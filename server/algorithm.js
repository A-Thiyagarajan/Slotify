// Bounded constraint search: hard conflicts are rejected before scoring soft preferences.
export function generate({subjects, faculty, rooms, section, days, periods}) {
 const slots=days.flatMap(day=>Array.from({length:periods},(_,i)=>({day,period:i+1})));
 const jobs=subjects.flatMap(s=>Array.from({length:Math.max(0,s.weeklyHours||0)},()=>s)).sort((a,b)=>(b.consecutive||1)-(a.consecutive||1));
 const usedClass=new Set(),usedFaculty=new Set(),usedRoom=new Set(),daySubject=new Set(),sessions=[];
 let nodes=0;
 function search(i){if(i===jobs.length)return true;if(++nodes>180000)return false;const s=jobs[i],f=faculty.find(x=>String(x._id)===String(s.faculty)),candidates=slots.slice().sort((a,b)=>score(s,b)-score(s,a));
  for(const slot of candidates){const key=`${slot.day}/${slot.period}`,fk=`${f?f._id:'none'}/${key}`,ss=`${s._id}/${key}`,dayKey=`${s._id}/${slot.day}`;if(usedClass.has(key)||usedFaculty.has(fk)||usedRoom.has(key)||f?.unavailable?.includes(key)||(s.type!=='Theory'&&slot.period===periods))continue;
   const room=rooms.find(r=>r.type===s.roomType&&r.capacity>=(section.students||0)&&!usedRoom.has(`${r._id}/${key}`))||rooms.find(r=>r.capacity>=(section.students||0)&&!usedRoom.has(`${r._id}/${key}`));if(!room)continue;
   const session={subject:s._id,faculty:f?f._id:null,room:room._id,...slot};sessions.push(session);usedClass.add(key);if(f)usedFaculty.add(fk);usedRoom.add(`${room._id}/${key}`);const repeat=daySubject.has(dayKey);daySubject.add(dayKey);
   if(search(i+1))return true;sessions.pop();usedClass.delete(key);if(f)usedFaculty.delete(fk);usedRoom.delete(`${room._id}/${key}`);if(!repeat)daySubject.delete(dayKey);
  }return false;
 }
 function score(s,slot){return (daySubject.has(`${s._id}/${slot.day}`)?-100:0) - Math.abs(slot.period-(periods+1)/2);}
 if(!search(0))return {ok:false,reason:`Could not place ${jobs.length-sessions.length} of ${jobs.length} required sessions. Add suitable rooms/faculty, increase periods, or reduce weekly hours.`,sessions,placed:sessions.length,required:jobs.length,nodes};return {ok:true,sessions,placed:sessions.length,required:jobs.length,nodes};
}
