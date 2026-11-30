/* SI units internally: m, N, Pa. Linear 2D pin-jointed truss. */
function solve(model){
 const {nodes,members}=model, n=nodes.length*2;
 if(!nodes.length||!members.length||n>400)throw Error('Require 1–200 nodes and at least one member.');
 const K=Array.from({length:n},()=>Array(n).fill(0)), F=[],free=[], data=[];
 nodes.forEach((p,i)=>{if(![p.x,p.y,p.fx,p.fy].every(Number.isFinite))throw Error('Invalid node '+i); F.push(p.fx*1000,p.fy*1000);if(!p.rx)free.push(2*i);if(!p.ry)free.push(2*i+1);});
 members.forEach((m,i)=>{let a=nodes[m.a],b=nodes[m.b];if(!a||!b||![m.E,m.A,m.fy].every(v=>Number.isFinite(v)&&v>0))throw Error('Invalid member '+i);let dx=b.x-a.x,dy=b.y-a.y,L=Math.hypot(dx,dy);if(L<1e-8)throw Error('Zero length member '+i);let c=dx/L,s=dy/L,v=[-c,-s,c,s],d=[2*m.a,2*m.a+1,2*m.b,2*m.b+1],EA=m.E*1e9*m.A*1e-6;for(let j=0;j<4;j++)for(let k=0;k<4;k++)K[d[j]][d[k]]+=EA/L*v[j]*v[k];data.push({L,v,d,EA});});
 const M=free.map(i=>free.map(j=>K[i][j]).concat(F[i])), q=free.length, scale=Math.max(1,...M.map((r,i)=>Math.abs(r[i])));
 for(let k=0;k<q;k++){let p=k;for(let i=k+1;i<q;i++)if(Math.abs(M[i][k])>Math.abs(M[p][k]))p=i;if(Math.abs(M[p][k])<scale*1e-12)throw Error('Unstable or ill-conditioned model: check supports and connectivity.');[M[k],M[p]]=[M[p],M[k]];for(let i=k+1;i<q;i++){let t=M[i][k]/M[k][k];for(let j=k;j<=q;j++)M[i][j]-=t*M[k][j];}}
 let U=Array(n).fill(0);for(let i=q-1;i>=0;i--){let v=M[i][q];for(let j=i+1;j<q;j++)v-=M[i][j]*U[free[j]];U[free[i]]=v/M[i][i];}
 let R=K.map((r,i)=>r.reduce((v,k,j)=>v+k*U[j],0)-F[i]);let results=data.map((d,i)=>{let force=d.EA/d.L*d.v.reduce((v,k,j)=>v+k*U[d.d[j]],0),stress=force/members[i].A;return {force:force/1000,stress,strain:force/d.EA,util:Math.abs(stress)/members[i].fy,L:d.L};});return {U,R,results,residual:Math.max(0,...free.map(i=>Math.abs(R[i]))),maxDisp:Math.max(...nodes.map((_,i)=>Math.hypot(U[2*i],U[2*i+1])))*1000};
}
if(typeof module!=='undefined')module.exports={solve};
