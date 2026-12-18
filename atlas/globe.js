/* Natural Earth coastlines on an orthographic globe. */
(() => {
  'use strict';
  const modal = document.getElementById('atlas');
  const body = document.getElementById('atlas-body');
  if (!modal || !body) return;

  const wrap = x => ((x + 180) % 360 + 360) % 360 - 180;
  const pi = Math.PI, deg = pi/180, sin = Math.sin, cos = Math.cos;
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  // Coordinates are intentionally city centres, never camera positions.
  const photos=window.studyPhotos;
  const centres=Object.assign(Object.create(null), Object.fromEntries(window.albumCentres||[]));
  // Match the gallery filters. Regions and photos without a city stay in
  // the dropdown, with no pin or change of globe position when selected.
  const unplaced=new Set(['Dragonfly','Roasted corn','Mackerel sky','Two rupees','Bougainvillea','Cyclone Yaas','Winter sunset']);
  const groups=new Map();
  photos.forEach(({place},index)=>{
    const name=unplaced.has(place)?'Other photographs':place==='Helsinki Airport'?'Helsinki':place;
    if(!groups.has(name)) groups.set(name,[]);
    groups.get(name).push(index);
  });
  const names=[...Object.keys(centres).filter(name=>groups.has(name)),
    ...[...groups.keys()].filter(name=>!centres[name]).sort()];
  const cities=names.map(name=>({name,centre:centres[name],list:groups.get(name)}));
  const texture=window.studyCoast;
  const w=texture.naturalWidth,h=texture.naturalHeight;

  // Orthographic ray/sphere intersection with the same lighting, centre,
  // and hit testing on both graphics paths. No animation loop runs at rest.
  const lightDevice = (navigator.deviceMemory || 8) <= 2 ||
    (navigator.hardwareConcurrency || 8) <= 2 || navigator.connection?.saveData;
  function accelerated() {
    const surface = document.createElement('canvas');
    const gl = surface.getContext('webgl', {
      antialias:false, depth:false, stencil:false, powerPreference:'low-power',
      failIfMajorPerformanceCaveat:true
    });
    if (!gl || !gl.getShaderPrecisionFormat(gl.FRAGMENT_SHADER,gl.HIGH_FLOAT).precision) return null;
    const program = gl.createProgram();
    const compile = (kind,source) => {
      const shader = gl.createShader(kind);
      gl.shaderSource(shader,source);
      gl.compileShader(shader);
      gl.attachShader(program,shader);
      gl.deleteShader(shader);
    };
    compile(gl.VERTEX_SHADER,`
      attribute vec2 point;
      varying vec2 p;
      void main() {
        p = point;
        gl_Position = vec4(point, 0., 1.);
      }`);
    compile(gl.FRAGMENT_SHADER,`
      precision highp float;
      varying vec2 p;
      uniform sampler2D map;
      uniform vec2 centre;
      uniform float diameter;
      const float PI=3.14159265359;
      void main() {
        float z2=1.-dot(p,p);
        if (z2<0.) discard;
        float z=sqrt(z2), c=cos(centre.y), s=sin(centre.y);
        float u=fract(0.5+(centre.x+atan(p.x,z*c-p.y*s))/(2.*PI));
        float v=0.5-asin(clamp(p.y*c+z*s,-1.,1.))/PI;
        vec3 ink=texture2D(map,vec2(u,v)).rgb;
        float shade=(.48+.40*z+.25*p.y-.23*p.x)*(.76+.24*min(1.,4.*z));
        vec2 shine=p-vec2(-.35,.4);
        float grain=(fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))))-.5)*.061;
        float spec=.1647*pow(max(0.,.97-2.2*dot(shine,shine)),3.);
        float a=min(1.,z2*diameter*.5);
        gl_FragColor=vec4((shade*ink+grain+spec+vec3(.039,.02,.004))*a,a);
      }`);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program,gl.LINK_STATUS)) return null;
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
    const point = gl.getAttribLocation(program,'point');
    gl.enableVertexAttribArray(point);
    gl.vertexAttribPointer(point,2,gl.FLOAT,false,0,0);
    gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());
    for (const parameter of [gl.TEXTURE_MAG_FILTER,gl.TEXTURE_MIN_FILTER])
      gl.texParameteri(gl.TEXTURE_2D,parameter,gl.LINEAR);
    for (const parameter of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])
      gl.texParameteri(gl.TEXTURE_2D,parameter,gl.CLAMP_TO_EDGE);
    const centre = gl.getUniformLocation(program,'centre');
    const diameter = gl.getUniformLocation(program,'diameter');
    let last;
    surface.addEventListener('webglcontextlost', () => { gpu=null; if(modal.open) draw(); });
    return (paint,d,lon,lat) => {
      if(gl.isContextLost() || w>gl.getParameter(gl.MAX_TEXTURE_SIZE)) return false;
      if(surface.width!==d) surface.width=surface.height=d;
      if (last!==texture) {
        gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,texture);
        if(gl.getError()!==gl.NO_ERROR) return false;
        last=texture;
      }
      gl.viewport(0,0,d,d);
      gl.uniform2f(centre,lon*deg,lat*deg);
      gl.uniform1f(diameter,d);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.TRIANGLES,0,3);
      paint.clearRect(0,0,d,d);
      paint.drawImage(surface,0,0);
      return true;
    };
  }
  let gpu=null, pixelsForMap;
  if (!lightDevice) {
    try { gpu=accelerated(); } catch { gpu=null; }
  }

  function drawPixels(paint,d,lon,lat) {
    if (!pixelsForMap) {
      const sheet=document.createElement('canvas');
      sheet.width=w;sheet.height=h;
      const ctx=sheet.getContext('2d',{willReadFrequently:true});
      ctx.drawImage(texture,0,0);
      pixelsForMap=ctx.getImageData(0,0,w,h).data;
      sheet.width=1;
    }
    const frame=paint.createImageData(d,d), pixels=frame.data;
    const r=d/2, c=cos(lat*deg), s=sin(lat*deg);
    const offset=(lon+540)*w/360;

    let seed=34070;
    for(let row=0;row<d;row++) {
      const y=(r-row-.5)/r, span=1-y*y, t=Math.sqrt(span)*r;
      for(let col=Math.max(0,Math.floor(r-t));col<r+t;col++) {
        const x=(col+.5-r)/r, z2=span-x*x;
        if (z2<0) continue;
        const z=Math.sqrt(z2), north=y, east=x;
        const u=(offset+Math.atan2(east,z*c-north*s)*w/(2*pi))%w;
        const v=clamp((.5-Math.asin(clamp(north*c+z*s,-1,1))/pi)*h,0,h-1.01);
        const k=((v|0)*w+(u|0))*4, p=(row*d+col)*4;
        const a=u%1,b=v%1, right=(u|0)===w-1?k:k+4;
        const light=.48+.40*z+.25*y-.23*x;
        seed=(Math.imul(seed,1664525)+1013904223)>>>0;
        const sheen=42*Math.max(0,.97-2.2*((x+.35)**2+(y-.4)**2))**3;
        const grain=(seed/4294967296-.5)*17;
        const shade=light*(.76+.24*Math.min(1,4*z));
        for(let channel=0;channel<3;channel++) {
          const f=k+channel,g=right+channel;
          const value=(pixelsForMap[f]*(1-a)+pixelsForMap[g]*a)*(1-b)+(pixelsForMap[f+w*4]*(1-a)+pixelsForMap[g+w*4]*a)*b;
          pixels[p+channel]=value*shade+grain+sheen+(channel===0?10:channel===1?5:1);
        }
        pixels[p+3]=255*Math.min(1,z2*r);
      }
    }
    paint.putImageData(frame,0,0);
  }
  function render(canvas,lon,lat,moving) {
    const size=canvas.getBoundingClientRect().width;
    if (!size) return;
    const cap=gpu ? 1024 : moving ? (lightDevice ? 150 : 225) : (lightDevice ? 380 : 620);
    const d=Math.max(8,Math.min(cap,Math.round(size*clamp(window.devicePixelRatio||1,1.5,2.2))));
    if (canvas.width!==d || canvas.height!==d) canvas.width=canvas.height=d;
    const paint=canvas.getContext('2d');
    if (!gpu || !gpu(paint,d,lon,lat)) {
      gpu=null;
      modal.dataset.renderer='canvas';
      drawPixels(paint,d,lon,lat);
    }
    const r=d/2, c=cos(lat*deg), s=sin(lat*deg);
    // Draw the active city last, so close neighbours remain legible.
    pins=[];
    cities.forEach(({centre},i)=>{
      if(!centre) return;
      const [x,y]=centre;
      const a=(x-lon)*deg, b=y*deg;
      if(s*sin(b)+c*cos(b)*cos(a)<0) return;
      pins.push({i,x:r+r*cos(b)*sin(a),y:r-r*(c*sin(b)-s*cos(b)*cos(a))});
    });
    pins.sort((a,b)=>Number(a.i===active)-Number(b.i===active));
    for(const {i,x,y} of pins){
      const chosen=i===active;
      paint.beginPath();paint.arc(x,y,d*(chosen?.014:.008),0,2*pi);
      paint.fillStyle=chosen?'#b22f14':'#142f28';paint.fill();
      paint.strokeStyle='#fff2ce';paint.lineWidth=d*.003;paint.stroke();
      if(chosen){
        paint.beginPath();paint.arc(x,y,d*.022,0,2*pi);paint.lineWidth=d*.002;paint.stroke();
      }
    }
  }
  body.innerHTML=`
    <div class="atlas-stage">
      <canvas id="world-map" width="500" height="500" tabindex="0" role="application" aria-label="Globe of photographs" aria-describedby="globe-help"></canvas>
      <div id="globe-help">Drag or use the arrow keys to turn the globe. Pick a pin or choose a place. Tap overlapping pins again to cycle.</div>
    </div>
    <div class="atlas-details">
      <div class="place-picker">
        <button type="button" id="backplace" aria-label="Previous place">←</button>
        <select id="atlas-target" aria-label="Choose a place"></select>
        <button type="button" id="nextplace" aria-label="Next place">→</button>
      </div>
      <div class="prints" aria-live="polite"></div>
      <p class="atlas-note">Pins mark city centres. Coastlines from <a href="https://www.naturalearthdata.com/">Natural Earth</a>.</p>
    </div>`;
  const canvas=body.querySelector('#world-map');
  const target=body.querySelector('#atlas-target');
  const output=body.querySelector('.prints');
  cities.forEach(({name},i)=>target.add(new Option(name,String(i))));
  let lon=53, lat=32, active=0, pins=[], drag=null, animation, finish;
  function refresh() {
    const city=cities[active];
    target.value=String(active);
    output.replaceChildren();
    for(const i of city.list) {
      const item=photos[i];
      const button=document.createElement('button'), image=new Image(), label=document.createElement('span');
      image.loading='lazy';image.src=item.thumb; image.alt=item.alt; label.textContent=item.label;
      button.append(image,label);
      button.onclick=()=>{
        modal.close();
        document.dispatchEvent(new CustomEvent('openphoto',{detail:{index:i,list:city.list}}));
      };
      output.append(button);
    }
  }
  function draw(quick=false) {
    if (modal.open) render(canvas,lon,lat,quick);
  }
  function settle() {
    clearTimeout(finish);
    cancelAnimationFrame(animation);animation=null;
    draw();
  }
  function move(nextLon,nextLat) {
    lon=wrap(nextLon); lat=clamp(nextLat,-90,90);
    if (!animation) animation=requestAnimationFrame(()=>{animation=null;draw(true);});
    clearTimeout(finish);
    finish=setTimeout(settle,150);
  }
  function jump(i) {
    active=(i+cities.length)%cities.length;
    if(cities[active].centre) [lon,lat]=cities[active].centre;
    refresh();settle();
  }
  target.onchange=()=>jump(Number(target.value));
  body.querySelector('#backplace').onclick=()=>jump(active-1);
  body.querySelector('#nextplace').onclick=()=>jump(active+1);
  canvas.addEventListener('keydown',event=>{
    const step=event.shiftKey?1:6;
    switch(event.key) {
      case 'ArrowLeft': move(lon-step,lat); break;
      case 'ArrowRight': move(lon+step,lat); break;
      case 'ArrowUp': move(lon,lat+step); break;
      case 'ArrowDown': move(lon,lat-step); break;
      case 'Home': jump(0); break;
      default: return;
    }
    event.preventDefault();
  });
  canvas.addEventListener('pointerdown',event=>{
    if (drag || event.button!==0) return;
    canvas.setPointerCapture(event.pointerId);
    drag={id:event.pointerId,x:event.clientX,y:event.clientY,startLon:lon,startLat:lat,moved:false};
  });
  canvas.addEventListener('pointermove',event=>{
    if (!drag || drag.id!==event.pointerId) return;
    const dx=event.clientX-drag.x,dy=event.clientY-drag.y;
    if (!drag.moved && Math.hypot(dx,dy)<4) return;
    drag.moved=true;
    const scale=146/canvas.getBoundingClientRect().width;
    move(drag.startLon-dx*scale,drag.startLat+dy*scale);
  });
  canvas.addEventListener('pointerup',event=>{
    if (!drag || drag.id!==event.pointerId) return;
    if (!drag.moved) {
      const {left,top,width}=canvas.getBoundingClientRect();
      const scale=canvas.width/width;
      const nearest=pins.map(p=>({i:p.i,d:Math.hypot(p.x/scale+left-event.clientX,p.y/scale+top-event.clientY)})).sort((a,b)=>a.d-b.d)[0];
      if (nearest && nearest.d<=Math.max(14,width*.04)) {
        // When multiple cities share the same touch target, tap again to cycle.
        const close=pins.filter(p=>Math.hypot(p.x/scale+left-event.clientX,p.y/scale+top-event.clientY)<Math.max(11,width*.027)).map(p=>p.i).sort((a,b)=>a-b);
        const next=close.length>1 && close.includes(active) ? close[(close.indexOf(active)+1)%close.length] : nearest.i;
        jump(next);
      }
    }
    drag=null; settle();
  });
  canvas.addEventListener('lostpointercapture',()=>{if (drag) { drag=null; settle(); }});
  modal.addEventListener('roomopen',settle);
  modal.addEventListener('close',()=>{drag=null;clearTimeout(finish);});
  new ResizeObserver(()=>{if (modal.open && !drag) draw();}).observe(canvas);
  refresh();
  modal.dataset.renderer=gpu?'webgl':'canvas';
  if (modal.open) settle();
})();
