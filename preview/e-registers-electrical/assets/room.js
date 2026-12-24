// Lights the kitchen photo. room-data.js holds two images: the photo with its daylight removed, and where each circuit's light falls.
// They are embedded so the page also works when opened from a folder.
function lightRoom(c,done,fail){
 const gl=c.getContext('webgl',{alpha:false,antialias:false,powerPreference:'low-power'});if(!gl)throw Error('no webgl');
 const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(o));return o};
 const p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,'attribute vec2 a;varying vec2 v;void main(){v=a;gl_Position=vec4(a,0.,1.);}'));
 gl.attachShader(p,sh(gl.FRAGMENT_SHADER,`precision highp float;varying vec2 v;uniform sampler2D R,M;uniform vec4 L;uniform vec4 V;uniform vec3 F;uniform vec2 px;
 float m(vec2 u,float i){vec2 c=vec2(mod(i,4.),floor(i/4.));vec2 e=vec2(.0012,.0016);float a=texture2D(M,(clamp(u,e,1.-e)+c)/vec2(4.,2.)).r;return a*a;}
 void main(){vec2 s=vec2(v.x*.5+.5,.5-v.y*.5);vec2 u=V.xy+s*V.zw;vec3 A=pow(texture2D(R,u).rgb,vec3(2.2));float l=dot(A,vec3(.2126,.7152,.0722));
 vec3 o=A*vec3(.30,.46,1.)*m(u,6.)*.3;
 o+=L.x*(A*m(u,0.)*2.*vec3(1.06,.86,.60)+m(u,5.)*1.5*vec3(1.,.86,.62));
 float D=m(u,4.);o+=L.y*(A*m(u,1.)*2.*vec3(1.10,.84,.50)+D*(.18+1.25*pow(clamp((l-.1)/.45,0.,1.),1.2))*vec3(1.,.80,.46)+m(u,7.)*.1*vec3(1.,.72,.36));
 o+=L.z*A*m(u,2.)*2.*vec3(1.06,.96,.80);o+=L.w*A*m(u,3.)*2.*vec3(.90,1.,1.12);
 vec2 q=(s-F.xy)*px/px.y;float r=length(q);o+=F.z*A*(smoothstep(.36,.04,r)*1.35+smoothstep(.20,.13,r)*.45+exp(-r*4.)*.22)*vec3(1.,.95,.82);
 o=o/(1.+.18*o);o=pow(clamp(o,0.,1.),vec3(1./2.2));
 o+=(fract(52.98*fract(dot(mod(gl_FragCoord.xy,64.),vec2(.06711,.00584))))-.5)/220.;gl_FragColor=vec4(o,1.);}`));
 gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error('link');gl.useProgram(p);
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.bindAttribLocation(p,0,'a');gl.vertexAttribPointer(gl.getAttribLocation(p,'a'),2,gl.FLOAT,false,0,0);
 const U=n=>gl.getUniformLocation(p,n),u={L:U('L'),V:U('V'),F:U('F'),px:U('px')};gl.uniform1i(U('R'),0);gl.uniform1i(U('M'),1);
 let n=0,ready=false,view=[0,0,1,1];ROOM_IMAGES.forEach((s,i)=>{const im=new Image;im.onerror=fail;im.onload=()=>{try{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im);for(const[a,b]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,a,b);if(++n===2){ready=true;done()}}catch(e){fail()}};im.src=s});
 return{size(fx,fy,up){const w=c.clientWidth,h=c.clientHeight,d=Math.min(devicePixelRatio||1,2);c.width=w*d;c.height=h*d;gl.viewport(0,0,c.width,c.height);const ia=1384/1260,a=w/h;let vw=1,vh=1;if(a>ia)vh=ia/a;else vw=a/ia;view=[(1-vw)*fx,(1-vh)*fy-up,vw,vh]},
 draw(L,F){if(!ready)return;gl.uniform4fv(u.L,L);gl.uniform4fv(u.V,view);gl.uniform3fv(u.F,F);gl.uniform2f(u.px,c.width,c.height);gl.drawArrays(gl.TRIANGLES,0,3)}}
}
