(function(root){
 function greedy(amount,coins){var left=amount,out=[];coins.slice().sort(function(a,b){return b-a;}).forEach(function(c){while(left>=c){out.push(c);left-=c;}});return {coins:out,rest:left};}
 function optimal(amount,coins){var INF=1e9,best=new Array(amount+1).fill(INF),from=new Array(amount+1).fill(0);best[0]=0;
  for(var a=1;a<=amount;a++)coins.forEach(function(c){if(c<=a&&best[a-c]+1<best[a]){best[a]=best[a-c]+1;from[a]=c;}});
  if(best[amount]>=INF)return {coins:[],rest:amount};var out=[],a2=amount;while(a2>0){out.push(from[a2]);a2-=from[a2];}return {coins:out.sort(function(x,y){return y-x;}),rest:0};}
 var GRAPH={nodes:["Hall","Gymnase","Salle info","Biblio","Cafétéria","Sortie arrière","Parking"],
  pos:[[80,200],[230,80],[230,320],[400,120],[400,280],[560,200],[690,200]],
  edges:[[0,1,4],[0,2,2],[1,3,5],[2,3,8],[2,4,10],[3,5,2],[4,5,3],[1,2,1],[5,6,1],[4,6,6]]};
 function dijkstra(g,src){var n=g.nodes.length,dist=new Array(n).fill(Infinity),prev=new Array(n).fill(-1),vis=new Array(n).fill(false),steps=[];dist[src]=0;
  for(var k=0;k<n;k++){var u=-1;for(var i=0;i<n;i++)if(!vis[i]&&(u<0||dist[i]<dist[u]))u=i;if(u<0||dist[u]===Infinity)break;vis[u]=true;var upd=[];
   g.edges.forEach(function(e){var a=e[0],b=e[1],w=e[2],v=-1;if(a===u)v=b;else if(b===u)v=a;if(v>=0&&!vis[v]&&dist[u]+w<dist[v]){dist[v]=dist[u]+w;prev[v]=u;upd.push(v);}});
   steps.push({u:u,dist:dist.slice(),vis:vis.slice(),upd:upd});}
  return {dist:dist,prev:prev,steps:steps};}
 function path(prev,t){var p=[],c=t;while(c>=0){p.unshift(c);c=prev[c];}return p;}
 function hanoi(n){var m=[];(function h(k,a,b,c){if(k===0)return;h(k-1,a,c,b);m.push([a,c]);h(k-1,b,a,c);})(n,0,1,2);return m;}
 function dicho(arr,t){var lo=0,hi=arr.length-1,steps=[];while(lo<=hi){var mid=(lo+hi)>>1;steps.push({lo:lo,hi:hi,mid:mid});if(arr[mid]===t)return {idx:mid,steps:steps};if(arr[mid]<t)lo=mid+1;else hi=mid-1;}return {idx:-1,steps:steps};}
 var api={greedy:greedy,optimal:optimal,GRAPH:GRAPH,dijkstra:dijkstra,path:path,hanoi:hanoi,dicho:dicho};
 if(typeof module!=="undefined"&&module.exports)module.exports=api;else root.AlgoCore=api;
})(typeof window!=="undefined"?window:this);
