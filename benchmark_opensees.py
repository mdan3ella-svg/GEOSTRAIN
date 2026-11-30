# Run with: pip install openseespy; python benchmark_opensees.py
import csv
import openseespy.opensees as o
with open('reference.csv','w',newline='') as f:
 w=csv.writer(f);w.writerow(['n','displacement_mm','stress_MPa'])
 for n in [1,2,4,8,16,32]:
  o.wipe();o.model('basic','-ndm',2,'-ndf',2)
  for i in range(n+1):
   o.node(i+1,2*i/n,0);o.fix(i+1,int(i==0),1)
  o.uniaxialMaterial('Elastic',1,200e9)
  for i in range(n):o.element('Truss',i+1,i+1,i+2,.002,1)
  o.timeSeries('Linear',1);o.pattern('Plain',1,1);o.load(n+1,100000,0)
  o.system('BandSPD');o.numberer('Plain');o.constraints('Plain');o.integrator('LoadControl',1);o.algorithm('Linear');o.analysis('Static')
  if o.analyze(1)!=0:raise RuntimeError('Analysis failed')
  w.writerow([n,o.nodeDisp(n+1,1)*1000,o.eleResponse(1,'axialForce')[0]/.002/1e6])
