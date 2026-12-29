// Applique les textes changés par Wilma (onglet Textes), avant que les autres scripts ne touchent à la page.
{const T=Reglages.lire().textes;if(T&&Object.keys(T).length){const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),l=[];while(w.nextNode())l.push(w.currentNode);
for(const n of l){const o=n.data.trim();if(!o||!Object.hasOwn(T,o)||n.parentElement.closest('script,style,svg'))continue;if(T[o]){n.data=n.data.replace(o,()=>T[o]);continue}if(!n.parentElement.closest('a,button,label')){n.data='';if(!n.parentElement.textContent.trim())n.parentElement.hidden=true}}}}
