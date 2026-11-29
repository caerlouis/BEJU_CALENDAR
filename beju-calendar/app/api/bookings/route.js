import {createClient} from '@supabase/supabase-js';
import {NextResponse} from 'next/server';
export const dynamic='force-dynamic';
const names=['Beji','Jake','Caer','Swit','Jazel','Jaylord','Daniel'];
function db(){return createClient(process.env.SUPABASE_URL,process.env.SUPABASE_SERVICE_ROLE_KEY,{auth:{persistSession:false}})}
function fail(e){return NextResponse.json({error:e.message||'Request failed'},{status:500})}
function valid(b){if(!b.client?.trim()||!b.location?.trim()||!/^\d{4}-\d{2}-\d{2}$/.test(b.date)||!/^\d{2}:\d{2}$/.test(b.start)||!/^\d{2}:\d{2}$/.test(b.end)||b.end<=b.start||!Array.isArray(b.shooters)||!b.shooters.length||!b.shooters.every(n=>names.includes(n)))throw Error('Complete all fields and choose a valid time range and shooters.');return {client:b.client.trim(),location:b.location.trim(),date:b.date,start:b.start,end:b.end,shooters:[...new Set(b.shooters)],event:b.event?.trim()||'',notes:b.notes?.trim()||''}}
export async function GET(){try{const {data,error}=await db().from('bookings').select('*').order('date').order('start');if(error)throw error;return NextResponse.json(data)}catch(e){return fail(e)}}
export async function POST(req){try{const {data,error}=await db().from('bookings').insert(valid(await req.json())).select().single();if(error)throw error;return NextResponse.json(data)}catch(e){return fail(e)}}
export async function PUT(req){try{const b=await req.json();const {data,error}=await db().from('bookings').update(valid(b)).eq('id',b.id).select().single();if(error)throw error;return NextResponse.json(data)}catch(e){return fail(e)}}
export async function DELETE(req){try{const {id}=await req.json();const {error}=await db().from('bookings').delete().eq('id',id);if(error)throw error;return NextResponse.json({ok:true})}catch(e){return fail(e)}}
