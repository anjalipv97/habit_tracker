// Optional Playwright helper: authentic screenshots of a running web build.
// Start "npm run web" first; install playwright locally and its Chromium browser.
// This script uses a fresh browser context, not the user's real profile.
import { chromium } from 'playwright';
import fs from 'node:fs/promises';
const base=process.env.HABITT_URL||'http://localhost:8081';
const out='evidence/web';
await fs.mkdir(out,{recursive:true});
const browser=await chromium.launch({headless:true});
const context=await browser.newContext({viewport:{width:390,height:844},deviceScaleFactor:2,isMobile:true,hasTouch:true});
const page=await context.newPage();
const shot=async(name)=>{await page.waitForTimeout(350);await page.screenshot({path:out+'/'+name+'.png',fullPage:true});console.log('Captured',name);};
const button=(label)=>page.getByRole('button',{name:label,exact:true});
const waitText=async(text)=>page.getByText(text,{exact:true}).first().waitFor({timeout:20000});
const fill=async(label,value)=>page.getByLabel(label,{exact:true}).fill(value);
try{
 await page.goto(base,{waitUntil:'domcontentloaded'});
 await button('Log in').waitFor({timeout:60000});await shot('01-login');
 await button('Create an account').click();
 await button('Create account').waitFor();await shot('02-signup');
 await fill('Your name','Anjali');await fill('Email address','anjali@example.com');
 await fill('Password','Habitt-test-only-2026');await fill('Confirm password','Habitt-test-only-2026');
 await button('Create account').click();await button('Add habit').waitFor({timeout:60000});await shot('03-home');
 await button('Add habit').click();
 await fill('Habit name','Practice coding');await fill('Description','Work on a small coding exercise daily.');
 await shot('04-add-habit');await button('Save').click();await waitText('Practice coding');
 await fill('My notes','Practiced React Native today.');await button('Save').click();await waitText('Changes saved.');await shot('05-habit-detail');
 await button('Mark as completed').click();await button('Completed · tap to undo').waitFor();await shot('06-completed');
 await button('Add to favorites').click();await button('Remove from favorites').waitFor();
 await shot('08-persistence-before');await page.reload({waitUntil:'domcontentloaded'});
 await page.getByLabel('My notes',{exact:true}).waitFor({timeout:60000});
 if(await page.getByLabel('My notes',{exact:true}).inputValue()!=='Practiced React Native today.')throw Error('Persistence check failed');
 await shot('09-persistence-after');
 // A fresh route after reload is safe on a local dev server with SPA fallback.
 await page.goto(base+'/favorites');await waitText('Practice coding');await shot('07-favorites');
 await page.goto(base+'/settings-menu');await button('Daily inspiration').waitFor();await shot('11-settings-menu');
 await page.goto(base+'/api');await waitText('Daily Inspiration');await button('Refresh quote').waitFor({timeout:20000});
 // Successful API screenshot only if a genuine quote and author were displayed.
 if(!(await page.getByText('Unable to load the quote. Check your connection and try again.').count())&&!(await page.getByText('Your daily quote will appear here.').count())) await shot('10-api-quote');
 else console.log('API did not return a verified quote; screenshot skipped.');
 await page.goto(base+'/settings');await page.getByRole('switch',{name:'Dark mode'}).waitFor({timeout:20000});await shot('12-light-theme');
 await page.getByRole('switch',{name:'Dark mode'}).click();await page.waitForTimeout(300);await shot('13-dark-theme');
 await page.goto(base+'/notifications');await waitText('Notifications');await shot('14-reminder-settings-web-only');
 await page.goto(base+'/profile');await waitText('Anjali');await shot('16-profile');
 console.log('Web evidence captured. Native notification evidence remains a separate real-device test.');
}catch(error){
 console.error('Capture stopped:',error.message,'Review the actual app and capture any missing evidence manually. Existing screenshots are preserved.');
 process.exitCode=1;
}finally{await context.close();await browser.close();}
