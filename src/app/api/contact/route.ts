import { NextResponse } from 'next/server';
import { getSupabase } from '@/lib/supabase';
export async function POST(request: Request) {
  const body=await request.json();
  if (!body?.email || !body?.name) return NextResponse.json({error:'Thông tin chưa đầy đủ'},{status:400});
  const supabase=getSupabase();
  if (supabase) { const {error}=await supabase.from('contacts').insert({name:body.name,email:body.email,phone:body.phone||null,message:body.message||null}); if(error) return NextResponse.json({error:'Không thể gửi liên hệ. Vui lòng thử lại.'},{status:500}); }
  return NextResponse.json({ok:true,message:'Cảm ơn bạn, An Mộc sẽ liên hệ sớm.'});
}
