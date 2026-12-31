/* Âge : même clé que la page d'accueil (sessionStorage « cana-edad »), donc une seule réponse par visite. */
(function(){
  var age=document.getElementById('age'); if(!age) return;
  var ok=false; try{ ok=sessionStorage.getItem('cana-edad')==='1'; }catch(e){}
  if(ok){ age.remove(); return; }
  document.body.classList.add('age-fige');
  var oui=age.querySelector('.oui'); if(oui) oui.focus();
  oui&&oui.addEventListener('click',function(){ try{ sessionStorage.setItem('cana-edad','1'); }catch(e){}
    document.body.classList.remove('age-fige'); age.style.opacity=0; setTimeout(function(){ age.remove(); },500); });
  var non=age.querySelector('.non');
  non&&non.addEventListener('click',function(){
    age.querySelector('h2').textContent='Vuelve cuando seas mayor de edad.';
    age.querySelector('p').textContent='Mientras tanto, nada de guaro. Este sitio es solo para mayores de 18 años.';
    age.querySelector('.btns').remove(); });
})();
