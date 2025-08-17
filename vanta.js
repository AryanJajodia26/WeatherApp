 

let toggle = document.querySelector(".toggle input");
let currentEffect = null;
// Initialize with Clouds effect
currentEffect = VANTA.CLOUDS({
       el: "#bg",
            mouseControls: true,
            touchControls: true,
            gyroControls: false,
            minHeight: 200.00,
            minWidth: 200.00,
            skyColor: 0x9a905f,
  cloudColor: 0x809b9f
        });

toggle.addEventListener("click", ()=>{
    if(currentEffect) {
    currentEffect.destroy();
}
    if(toggle.checked){
        currentEffect=VANTA.CLOUDS({
            el: "#bg",
            mouseControls: true,
            touchControls: true,
            gyroControls: false,
            minHeight: 200.00,
            minWidth: 200.00,
            highlightColor: 0xeddfb2,
            midtoneColor: 0xe5ff
        });
        
    }else{
        currentEffect= VANTA.CLOUDS({
            el: "#bg",
            mouseControls: true,
            touchControls: true,
            gyroControls: false,
            minHeight: 200.00,
            minWidth: 200.00,
            skyColor: 0x9a905f,
            cloudColor: 0x809b9f,
        });
    }
});

