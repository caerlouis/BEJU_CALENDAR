import {NextResponse} from 'next/server';
export function middleware(req){const password=process.env.STUDIO_PASSWORD; if(!password)return new NextResponse('Set STUDIO_PASSWORD before using the app.',{status:503});let supplied='';try{supplied=atob((req.headers.get('authorization')||'').split(' ')[1]||'')}catch{}if(supplied==='beju:'+password)return NextResponse.next();return new NextResponse('Team access required',{status:401,headers:{'WWW-Authenticate':'Basic realm="Beju Studio"'}})}
export const config={matcher:['/((?!_next/static|_next/image|logo.png|favicon.ico).*)']};
