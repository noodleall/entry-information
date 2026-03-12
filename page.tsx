'use client';
import { useState } from 'react';

export default function Home() {
  const [input, setInput] = useState('');
  const [user, setUser] = useState<any>(null);

  const search = async () => {
    const name = input.includes('/') ? input.split('/').filter(Boolean).pop() : input;
    const res = await fetch(`/api/entry/${name}`);
    const data = await res.json();
    setUser(data);
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', backgroundColor: '#f0f2f5', fontFamily: 'sans-serif' }}>
      <div style={{ backgroundColor: 'white', padding: '40px', borderRadius: '20px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', width: '350px', textAlign: 'center' }}>
        <h1 style={{ color: '#0055ff', marginBottom: '20px' }}>엔트리 유저 찾기</h1>
        <input 
          style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #ddd', marginBottom: '10px', boxSizing: 'border-box', color: 'black' }}
          placeholder="닉네임 또는 링크 입력"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && search()}
        />
        <button onClick={search} style={{ width: '100%', padding: '12px', backgroundColor: '#0055ff', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}>조회하기</button>
        {user && !user.error && (
          <div style={{ marginTop: '30px', color: 'black' }}>
            <img src={user.image?.nickname || 'https://playentry.org/img/DefaultUser.png'} style={{ width: '80px', height: '80px', borderRadius: '50%' }} />
            <h2 style={{ margin: '10px 0' }}>{user.nickname}</h2>
            <p style={{ color: '#666' }}>팔로워: {user.counts.followers} | 작품: {user.counts.projects}</p>
          </div>
        )}
        {user?.error && <p style={{ color: 'red', marginTop: '20px' }}>{user.error}</p>}
      </div>
    </div>
  );
}