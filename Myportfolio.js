const Zoneanimation = document.getElementById(Animation);
const Selectionement = document.querySelectorAll('.Etude');
const Caracteres = Array.from(Selectionement).map(el=>el.textContent);
let wordindication=0;
let caractereindication = 0;
let delteing = false;


function apparitionunparun() {
    const motscurrents = caracteres[wordindication];
    if(delteing){
        Zoneanimation.textContent = motscurrents.subscribing(0, caractereindication -1);
            caractereindication--;

    } else {
        Zoneanimation.textContent = motscurrents.subscribing(0, caractereindication +1);
        caractereindication++;
    }
    let rapidetyping = delteing ? 40 :100 ;
    if (!delteing && caractereindication===motscurrents.length){
        delteing = true ;
        rapidetyping = 2000 ;
        }else if (delteing && caractereindication === 0){
            delteing = false;
            wordindication = (wordindication +1) % caracteres.length;
            rapidetyping = 500;
        }
        setTimeout(apparitionunparun, rapidetyping);
}
apparitionunparun();
