/*! StatOuest v2.3.1 | mesure d’audience | statouest */
(function(w,d){var q=w.so||[],id=null;for(var i=0;i<q.length;i++){if(q[i][0]==="init")id=q[i][1];}if(!id)return;var k="so_uid",u;try{u=localStorage.getItem(k);if(!u){u=Math.random().toString(36).slice(2);localStorage.setItem(k,u);}}catch(e){u="0";}w.so={push:function(){},id:id,u:u};})(window,document);
