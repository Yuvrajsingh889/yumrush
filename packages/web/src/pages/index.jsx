import { useEffect, useState } from 'react';
import useSWR from 'swr';

const fetcher = (url) => fetch(url).then(r=>r.json());

function ChatBot() {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState('');
  const [messages, setMessages] = useState([]);

  const send = async () => {
    if (!value) return;
    const userMsg = { from: 'user', text: value };
    setMessages(m=>[...m, userMsg]);
    setValue('');
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/chat`, {
        method:'POST',
        headers:{'Content-Type':'application/json'},
        body: JSON.stringify({ message: value })
      });
      const data = await res.json();
      const reply = data.reply || (data.raw ? JSON.stringify(data.raw) : 'No reply');
      setMessages(m=>[...m, { from: 'bot', text: reply }]);
    } catch (e) {
      setMessages(m=>[...m, { from: 'bot', text: 'Chat failed: ' + String(e) }]);
    }
  };

  return (
    <div style={{position:'fixed', right:20, bottom:20, width:320, zIndex:999}}>
      <div style={{borderRadius:8, boxShadow:'0 6px 18px rgba(0,0,0,0.15)', overflow:'hidden'}}>
        <div style={{background:'#ff6a00', color:'#fff', padding:12, cursor:'pointer'}} onClick={()=>setOpen(o=>!o)}>
          Chat with YumRush
        </div>
        {open && (
          <div style={{background:'#fff', maxHeight:400, overflow:'auto', padding:12}}>
            <div style={{height:220, overflow:'auto', border:'1px solid #eee', padding:8, marginBottom:8}}>
              {messages.map((m, i)=>(
                <div key={i} style={{marginBottom:8, textAlign: m.from==='user' ? 'right' : 'left'}}>
                  <div style={{display:'inline-block', background: m.from==='user' ? '#f1f1f1' : '#eef7ff', padding:8, borderRadius:6}}>
                    {m.text}
                  </div>
                </div>
              ))}
            </div>
            <div style={{display:'flex', gap:8}}>
              <input value={value} onChange={e=>setValue(e.target.value)} style={{flex:1, padding:8}} placeholder="Say hi..." />
              <button onClick={send} style={{padding:'8px 12px'}}>Send</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function Home() {
  const { data } = useSWR('/api/restaurants', fetcher);
  return (
    <div style={{padding:24}}>
      <h1>YumRush — Restaurants</h1>
      <div style={{display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:12}}>
        {data?.restaurants?.map(r=>(
          <div key={r.id} style={{border:'1px solid #ddd', padding:12, borderRadius:8}}>
            <h3>{r.name}</h3>
            <p>{r.cuisines?.join(', ')}</p>
          </div>
        ))}
      </div>
      <ChatBot />
    </div>
  )
}
