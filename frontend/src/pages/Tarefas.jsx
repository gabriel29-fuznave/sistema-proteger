import React, { useEffect, useState } from 'react';
import axios from 'axios';
export default function Tarefas() {
  const [tarefas, setTarefas] = useState([]); const [loading, setLoading] = useState(true);
  const [newTitle, setNewTitle] = useState(''); const [newDesc, setNewDesc] = useState('');
  useEffect(()=>{ fetchTarefas(); }, []);
  const getAuthHeader = ()=>{ const token = localStorage.getItem('token'); return token ? { Authorization: `Bearer ${token}` } : {}; };
  const fetchTarefas = async ()=>{ setLoading(true); try{ const res = await axios.get('/api/tarefas'); setTarefas(res.data); }catch(err){console.error(err);}finally{setLoading(false);} };
  const criarTarefa = async ()=>{ if(!newTitle) return alert('Informe o título'); try{ const res = await axios.post('/api/tarefas',{titulo:newTitle,descricao:newDesc},{headers:getAuthHeader()}); setTarefas([res.data,...tarefas]); setNewTitle(''); setNewDesc(''); }catch(err){alert(err.response?.data?.message||'Erro');} };
  const moverTarefa = async (id, novoStatus)=>{ try{ await axios.put(`/api/tarefas/${id}`,{status:novoStatus},{headers:getAuthHeader()}); setTarefas(tarefas.map(t=>t.id===id?{...t,status:novoStatus}:t)); }catch(err){alert(err.response?.data?.message||'Erro');} };
  const colunas = ['A Fazer','Em Progresso','Concluído'];
  return (<div style={{padding:20}}><h1>Painel de Tarefas</h1><div style={{marginBottom:16}}><input value={newTitle} onChange={(e)=>setNewTitle(e.target.value)} placeholder='Título' style={{marginRight:8}} /><input value={newDesc} onChange={(e)=>setNewDesc(e.target.value)} placeholder='Descrição' style={{marginRight:8}} /><button onClick={criarTarefa}>Criar</button></div><div style={{display:'flex',gap:12}}>{colunas.map(col=>(<div key={col} style={{flex:1,background:'#f9fafb',padding:12,borderRadius:6}}><h3>{col}</h3>{loading?<p>Carregando...</p>:tarefas.filter(t=>t.status===col).map(t=>(<div key={t.id} style={{background:'#fff',padding:8,borderRadius:6,marginBottom:8}}><strong>{t.titulo}</strong><p style={{margin:0}}>{t.descricao}</p><div style={{marginTop:8}}>{colunas.filter(s=>s!==t.status).map(s=>(<button key={s} onClick={()=>moverTarefa(t.id,s)} style={{marginRight:6}}>{`Mover para ${s}`}</button>))}</div></div>))}</div>))}</div></div>);
