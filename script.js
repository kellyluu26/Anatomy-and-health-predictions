const data={
skull:{name:'Skull',system:'Skeletal system',desc:'A group of bones that protects the brain and supports the structures of the face.',conditions:['Skull fracture','Concussion and head trauma','Temporomandibular joint disorder']},
spine:{name:'Vertebral Column',system:'Skeletal system',desc:'A column of vertebrae that supports the body and protects the spinal cord.',conditions:['Scoliosis','Herniated disc','Spinal stenosis']},
ribcage:{name:'Rib Cage',system:'Skeletal system',desc:'The ribs, sternum, and thoracic vertebrae protect the heart and lungs.',conditions:['Rib fracture','Costochondritis','Chest wall deformities']},
pelvis:{name:'Pelvis',system:'Skeletal system',desc:'A ring of bones connecting the spine to the lower limbs.',conditions:['Pelvic fracture','Hip osteoarthritis','Sacroiliac joint dysfunction']},
'arm-bones':{name:'Upper Limb Bones',system:'Skeletal system',desc:'The humerus, radius, ulna, wrist, and hand bones support reaching and gripping.',conditions:['Fracture','Dislocation','Osteoporosis-related injury']},
'leg-bones':{name:'Lower Limb Bones',system:'Skeletal system',desc:'The femur, tibia, fibula, ankle, and foot bones support standing and walking.',conditions:['Stress fracture','Knee osteoarthritis','Ankle fracture']},
'facial-muscles':{name:'Facial Muscles',system:'Muscular system',desc:'Muscles that control facial expression and movements of the eyes, lips, and cheeks.',conditions:["Bell's palsy",'Muscle weakness','Jaw-related pain']},
'chest-muscles':{name:'Chest Muscles',system:'Muscular system',desc:'The pectoral and nearby muscles move the arms and assist chest movement.',conditions:['Muscle strain','Pectoralis tear','Myofascial pain']},
abdominals:{name:'Abdominal Muscles',system:'Muscular system',desc:'Muscles that stabilize the trunk, support posture, and compress abdominal contents.',conditions:['Abdominal strain','Hernia','Core weakness']},
'arm-muscles':{name:'Arm Muscles',system:'Muscular system',desc:'The biceps, triceps, and forearm muscles control elbow, wrist, and hand movement.',conditions:['Tendonitis','Muscle strain','Rotator cuff-related pain']},
'leg-muscles':{name:'Leg Muscles',system:'Muscular system',desc:'The quadriceps, hamstrings, calf, and hip muscles support locomotion and balance.',conditions:['Hamstring strain','Muscle cramp','Achilles tendon injury']},
lungs:{name:'Lungs',system:'Respiratory system',desc:'Paired organs where oxygen enters the blood and carbon dioxide leaves it.',conditions:['Asthma','Pneumonia','Chronic obstructive pulmonary disease']},
heart:{name:'Heart',system:'Cardiovascular system',desc:'A muscular pump that moves blood through the pulmonary and systemic circulations.',conditions:['Coronary artery disease','Arrhythmia','Heart failure']},
liver:{name:'Liver',system:'Digestive system',desc:'An organ involved in metabolism, bile production, energy storage, and detoxification.',conditions:['Fatty liver disease','Hepatitis','Cirrhosis']},
kidneys:{name:'Kidneys',system:'Urinary system',desc:'Paired organs that filter blood, produce urine, and help regulate fluid balance.',conditions:['Kidney stones','Chronic kidney disease','Urinary tract infection']},
intestines:{name:'Intestines',system:'Digestive system',desc:'The small and large intestines digest food, absorb nutrients and water, and form stool.',conditions:['Inflammatory bowel disease','Irritable bowel syndrome','Bowel obstruction']}
};
const conditions=[
{name:'Osteoporosis',system:'skeletal',organ:'Bones',text:'Loss of bone strength that raises fracture risk.'},
{name:'Scoliosis',system:'skeletal',organ:'Spine',text:'A sideways curvature of the spine.'},
{name:'Osteoarthritis',system:'skeletal',organ:'Joints',text:'Degeneration of joint cartilage and surrounding structures.'},
{name:'Muscle Strain',system:'muscular',organ:'Muscles',text:'Overstretching or tearing of muscle fibres.'},
{name:'Tendonitis',system:'muscular',organ:'Tendons',text:'Irritation or inflammation around a tendon.'},
{name:'Muscular Dystrophy',system:'muscular',organ:'Muscles',text:'A group of genetic disorders involving progressive muscle weakness.'},
{name:'Asthma',system:'organ',organ:'Lungs',text:'A chronic condition involving variable airway narrowing and inflammation.'},
{name:'Pneumonia',system:'organ',organ:'Lungs',text:'Infection involving the air sacs and surrounding lung tissue.'},
{name:'Coronary Artery Disease',system:'organ',organ:'Heart',text:'Reduced blood flow through arteries supplying the heart muscle.'},
{name:'Arrhythmia',system:'organ',organ:'Heart',text:'An abnormal heart rhythm that may be fast, slow, or irregular.'},
{name:'Fatty Liver Disease',system:'organ',organ:'Liver',text:'Excess fat accumulation in the liver.'},
{name:'Kidney Stones',system:'organ',organ:'Kidneys',text:'Hard mineral deposits that form in the urinary tract.'}
];
let filter='all';
const $=id=>document.getElementById(id);
function go(page){document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));$(page+'Page').classList.add('active');document.querySelectorAll('.nav').forEach(b=>b.classList.toggle('active',b.dataset.page===page));scrollTo({top:0,behavior:'smooth'})}
document.querySelectorAll('.nav').forEach(b=>b.onclick=()=>go(b.dataset.page));
document.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>go(b.dataset.go));
document.querySelectorAll('.layer').forEach(b=>b.onclick=()=>{document.querySelectorAll('.layer').forEach(x=>x.classList.remove('active'));b.classList.add('active');document.querySelectorAll('.body-layer').forEach(x=>x.classList.remove('active-layer'));$(b.dataset.layer+'Layer').classList.add('active-layer');$('layerTitle').textContent=b.dataset.layer==='skeleton'?'Skeletal System':b.dataset.layer==='muscles'?'Muscular System':'Internal Organs';});
document.querySelectorAll('.hotspot').forEach(el=>el.onclick=()=>{document.querySelectorAll('.hotspot').forEach(x=>x.classList.remove('selected'));document.querySelectorAll(`[data-key="${el.dataset.key}"]`).forEach(x=>x.classList.add('selected'));const d=data[el.dataset.key];$('infoBox').innerHTML=`<p class="eyebrow">${d.system}</p><h3>${d.name}</h3><p>${d.desc}</p><h4>Associated conditions</h4><ul>${d.conditions.map(c=>`<li>${c}</li>`).join('')}</ul>`;});
function render(){const q=$('search').value.toLowerCase();const list=conditions.filter(c=>(filter==='all'||c.system===filter)&&(`${c.name} ${c.organ} ${c.text}`.toLowerCase().includes(q)));$('conditionGrid').innerHTML=list.map(c=>`<article class="condition-card"><span class="tag">${c.system} · ${c.organ}</span><h3>${c.name}</h3><p>${c.text}</p></article>`).join('')||'<p>No matching conditions found.</p>'}
document.querySelectorAll('.filter').forEach(b=>b.onclick=()=>{document.querySelectorAll('.filter').forEach(x=>x.classList.remove('active'));b.classList.add('active');filter=b.dataset.filter;render();});
$('search').oninput=render;render();