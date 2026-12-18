
const SCREENS = [
 {"title":"01 · Login","screen":"Welcome back","items":[["brand","Habitt"],["text","Small steps. Strong habits."],["field","Email address"],["field","Password"],["primary","Log in"],["secondary","Create an account"],["text","Account and habits stay on this device."]]},
 {"title":"02 · Register","screen":"Create account","items":[["field","Your name"],["field","Email address"],["field","Password"],["field","Confirm password"],["primary","Create account"],["secondary","Log in instead"]]},
 {"title":"03 · Home","screen":"Habitt   ☰","items":[["heading","Hello, Anjali!"],["summary","Today’s progress  1 / 4"],["primary","+ Add habit"],["row","✓ Drink water    ☆"],["row","○ Read 20 minutes    ★"],["row","○ Exercise 30 minutes    ☆"],["row","○ Sleep 8 hours    ☆"],["nav","Home     Favorites     Profile"]]},
 {"title":"04 · Add / Edit","screen":"Create a habit","items":[["field","Habit name"],["field","Description"],["row","Habit reminder    ○"],["field","Reminder time  HH:MM"],["primary","Save"],["secondary","Cancel"]]},
 {"title":"05 · Detail","screen":"Habit details","items":[["heading","Read 20 minutes"],["text","Build a daily reading habit."],["primary","Mark as completed"],["field","My notes"],["primary","Save"],["row","Reminder 19:00"],["secondary","Edit habit"],["secondary","Add to favorites"],["secondary","Delete habit"]]},
 {"title":"06 · Favorites","screen":"Favorites","items":[["row","○ Read 20 minutes    ★"],["nav","Home     Favorites     Profile"]]},
 {"title":"07 · Profile","screen":"Profile","items":[["heading","Anjali"],["text","anjali@example.com"],["summary","Total habits: 4"],["row","Saved favorites: 1"],["secondary","Log out"],["nav","Home     Favorites     Profile"]]},
 {"title":"08 · Settings menu","screen":"Menu","items":[["row","Settings  ›"],["row","Favorites  ›"],["row","Notifications  ›"],["row","Daily inspiration  ›"],["row","Profile  ›"],["row","Privacy & data  ›"],["secondary","Log out"]]},
 {"title":"09 · Settings","screen":"Settings","items":[["row","Dark mode   ○"],["heading","Language"],["primary","English ✓"],["secondary","Malayalam"],["row","Notifications  ›"],["row","Privacy & data  ›"]]},
 {"title":"10 · Notifications","screen":"Notifications","items":[["row","Enable notifications  ○"],["row","Daily reminder  ✓"],["field","Reminder time  08:00"],["row","Individual habit alerts  ○"],["primary","Save & apply"],["secondary","Send test notification"]]},
 {"title":"11 · External API","screen":"Daily inspiration","items":[["summary","“  A fresh quote appears here.”"],["primary","Refresh quote"],["text","Source: DummyJSON Quotes API"]]},
 {"title":"12 · Privacy","screen":"Privacy & data","items":[["heading","About Habitt"],["text","Your account and habits are stored locally. No cloud synchronization."],["secondary","Delete local account and data"]]}
]
;
const color = (hex) => ({r:parseInt(hex.slice(1,3),16)/255,g:parseInt(hex.slice(3,5),16)/255,b:parseInt(hex.slice(5,7),16)/255});
const paint = (hex)=>[{type:"SOLID",color:color(hex)}];
async function main(){
 await figma.loadFontAsync({family:"Inter",style:"Regular"});
 await figma.loadFontAsync({family:"Inter",style:"Bold"});
 const text=(parent,name,str,x,y,size=15,bold=false,hex="#251B36",width=330)=>{
  const n=figma.createText();parent.appendChild(n);n.name=name;n.fontName={family:"Inter",style:bold?"Bold":"Regular"};n.characters=str;n.fontSize=size;n.fills=paint(hex);n.x=x;n.y=y;n.resize(width,n.height);n.textAutoResize="HEIGHT";return n;
 };
 const box=(parent,name,x,y,w,h,fill,r=12)=>{
   const n=figma.createRectangle();parent.appendChild(n);n.name=name;n.x=x;n.y=y;n.resize(w,h);n.cornerRadius=r;n.fills=paint(fill);return n;
 };
 const frames=[];
 for(let i=0;i<SCREENS.length;i++){
  const sc=SCREENS[i],f=figma.createFrame();f.name=sc.title;f.resize(390,844);f.x=(i%4)*440;f.y=Math.floor(i/4)*905;f.cornerRadius=28;f.fills=paint("#F8F5FC");f.clipsContent=true;figma.currentPage.appendChild(f);
  text(f,"Status","9:41",24,22,14,true,"#6F657D",100);
  text(f,"Title",sc.screen,24,56,24,true);
  let y=108;
  for(const [kind,label] of sc.items){
   const h={heading:34,text:48,brand:68,summary:70,field:56,row:52,primary:52,secondary:50,nav:54}[kind];
   const fills={primary:"#7747CD",summary:"#EDE3FC",brand:"#EDE3FC",field:"#FFFFFF",row:"#FFFFFF",secondary:"#FFFFFF",nav:"#FFFFFF"};
   if(fills[kind])box(f,kind,24,y,342,h,fills[kind]);
   const fg=kind==="primary"?"#FFFFFF":kind==="secondary"||kind==="brand"||kind==="nav"?"#7747CD":kind==="text"||kind==="field"?"#6F657D":"#251B36";
   text(f,label,label,kind==="heading"||kind==="text"?24:38,y+10,kind==="brand"?23:kind==="heading"?19:15,["primary","heading","brand","summary"].includes(kind),fg,310);
   y+=h+10;
  }
  frames.push(f);
 }
 figma.currentPage.selection=frames;figma.viewport.scrollAndZoomIntoView(frames);figma.closePlugin("Created 12 editable Habitt wireframes.");
}
main().catch(e=>figma.closePlugin("Could not create wireframes: "+String(e)));
