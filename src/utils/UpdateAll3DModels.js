export class UpdateAll3DModels{
    
    constructor(childrenRegistry){
        this.childrenRegistry = childrenRegistry;
    };

    updateAllModels = () => {
        
        this.childrenRegistry["Poles-Black"].visible = false;

        this.childrenRegistry["Mask"].material.color.set("#ffffff");
        this.childrenRegistry["Car"].material.color.set("#000000");

        this.childrenRegistry["Outlines"].material.emissive.set("#ffffff");
        this.childrenRegistry["Outlines"].material.emissiveIntensity = 0.5;

        this.childrenRegistry["FrontLigh5"].material.emissive.set("#759DDF");
        this.childrenRegistry["FrontLigh5"].material.emissiveIntensity = 20.0;
        this.childrenRegistry["BackLight8"].material.emissive.set("#ff0000");
        this.childrenRegistry["BackLight8"].material.emissiveIntensity = 20.0;

        this.childrenRegistry["Front_Wheels"].material.emissive.set("#ffffff");
        this.childrenRegistry["Front_Wheels"].material.emissiveIntensity = 1.6;

        this.childrenRegistry["BackWheels"].material.emissive.set("#ffffff");
        this.childrenRegistry["BackWheels"].material.emissiveIntensity = 1.6;

        this.childrenRegistry["ChargerSlot"].visible = false;
        this.childrenRegistry["ChargerSlot"].material.emissive.set("#18816B");
        this.childrenRegistry["ChargerSlot"].material.emissiveIntensity = 5.0;

        this.childrenRegistry["ChargingPlug"].visible = false;
        this.childrenRegistry["ChargingPlug"].material.emissive.set("#18816B");
        this.childrenRegistry["ChargingPlug"].material.emissiveIntensity = 5.0;

        this.childrenRegistry["Plants"].material.emissive.set("#ffffff");
        this.childrenRegistry["Plants"].material.emissiveIntensity = 0.5;

        this.childrenRegistry["Person"].visible = false;
        this.childrenRegistry["Person"].material.emissive.set("#68ae99");
        this.childrenRegistry["Person"].material.emissiveIntensity = 2.0;
    };
};