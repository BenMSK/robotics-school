// Checks the shared math helpers in index.html (the block between /* core-math */ and /* /core-math */).
// usage: node tools/mathcheck.js [index.html]   → prints "mathcheck: all N checks passed" or the failing check
const fs=require("fs"), path=require("path");
const file=process.argv[2]||path.join(__dirname,"..","index.html"), src=fs.readFileSync(file,"utf8");
const m=/\/\* core-math \*\/([\s\S]*?)\/\* \/core-math \*\//.exec(src); if(!m){ console.error("core-math block not found"); process.exit(1); }
const H=new Function(m[1]+"\nreturn {D2R,eye,mm,mT,tr,rx,ry,rz,chain,tp,inv,pos,rot,eulerZYX,dh,fkDH,UR5E,qmul,qaxis,q2R,R2q,qslerp,fk2,jac2,ik2link,eig2,fmtM};")();
let n=0; const near=(a,b,tol=1e-9)=>{ a=[a].flat(2); b=[b].flat(2); return a.length===b.length&&a.every((v,i)=>Math.abs(v-b[i])<tol); };
const check=(name,ok)=>{ n++; if(!ok){ console.error("FAIL: "+name); process.exit(1); } };
// UR5e at q = 0: the flange sits at (−a2−a3, −(d4+d6), d1−d5) = (−0.8172, −0.2329, 0.0628) m
const F=H.fkDH(H.UR5E,[0,0,0,0,0,0]); check("UR5e zero pose",near(H.pos(F[6]),[-0.8172,-0.2329,0.0628],1e-12));
const T=H.chain(H.tr(0.3,-0.2,0.5),H.rz(0.7),H.ry(-0.4),H.rx(1.1));
check("T·inv(T) = I",near(H.mm(T,H.inv(T)),H.eye(4),1e-12));
check("rotation is orthonormal",near(H.mm(H.rot(T),H.mT(H.rot(T))),H.eye(3),1e-12));
check("eulerZYX = Rz·Ry·Rx",near(H.eulerZYX(0.3,0.2,0.1),H.chain(H.rz(0.3),H.ry(0.2),H.rx(0.1))));
const a=H.qaxis([1,2,3],0.8), b=H.qaxis([0,1,-1],-1.3);
check("q → R → q",near(H.R2q(H.q2R(a)),a,1e-12));
check("R(a·b) = R(a)·R(b)",near(H.q2R(H.qmul(a,b)),H.mm(H.q2R(a),H.q2R(b)),1e-12));
check("R2q on a 180° turn",near(H.q2R(H.R2q(H.rx(Math.PI))),H.rx(Math.PI),1e-12));
check("slerp ends",near(H.qslerp(a,b,0),a,1e-12)&&near(H.qslerp(a,b,1),b,1e-12));
check("slerp halfway = half the angle",Math.abs(2*Math.acos(H.qslerp([1,0,0,0],H.qaxis([0,0,1],1.2),0.5)[0])-0.6)<1e-12);
const L=[1,0.7], q=[0.5,0.9], tip=H.fk2(L,q)[2];
check("2-link FK",near(tip,[Math.cos(0.5)+0.7*Math.cos(1.4),Math.sin(0.5)+0.7*Math.sin(1.4)],1e-12));
check("2-link IK(FK(q)) = q",near(H.ik2link(1,0.7,tip[0],tip[1],1),q,1e-12));
check("IK out of reach → null",H.ik2link(1,0.7,2,0)===null);
const J=H.jac2(L,q), e=1e-6, dq=[0,1].map(i=>{ const qq=q.slice(); qq[i]+=e; const t2=H.fk2(L,qq)[2]; return [(t2[0]-tip[0])/e,(t2[1]-tip[1])/e]; });
check("Jacobian = finite differences",near(J,[[dq[0][0],dq[1][0]],[dq[0][1],dq[1][1]]],1e-5));
check("det J = l1·l2·sin θ2",Math.abs(J[0][0]*J[1][1]-J[0][1]*J[1][0]-0.7*Math.sin(0.9))<1e-12);
const E=H.eig2(2,1,2); check("eig2",near([E.l1,E.l2,E.angle],[3,1,Math.PI/4],1e-12));
check("fmtM",H.fmtM([[1,-0.0001],[0,2]],2)==='<span class="mx" style="--n:2"><span>1.00</span><span>0.00</span><span>0.00</span><span>2.00</span></span>');
console.log("mathcheck: all "+n+" checks passed");
