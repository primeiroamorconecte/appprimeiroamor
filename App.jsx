import React, { useState } from 'react'

function NavItem({label, page, setPage, current}){
  return <button onClick={()=>setPage(page)} className={current===page ? 'font-bold text-orange-500 mx-2' : 'mx-2'}>{label}</button>
}

export default function App(){
  const [page, setPage] = useState('home')

  return (
    <div className="min-h-screen bg-neutral-950 text-white">
      <header className="p-4 flex justify-between items-center border-b border-neutral-800">
        <h1 className="text-xl font-bold text-orange-500">Primeiro Amor Conecte</h1>
        <nav className="flex flex-wrap">
          <NavItem label="Início" page="home" setPage={setPage} current={page}/>
          <NavItem label="Eventos" page="eventos" setPage={setPage} current={page}/>
          <NavItem label="Sermões" page="sermoes" setPage={setPage} current={page}/>
          <NavItem label="Células" page="celulas" setPage={setPage} current={page}/>
          <NavItem label="Doações" page="doacoes" setPage={setPage} current={page}/>
          <NavItem label="Orações" page="oracoes" setPage={setPage} current={page}/>
          <NavItem label="Membros" page="membros" setPage={setPage} current={page}/>
          <NavItem label="Voluntários" page="voluntarios" setPage={setPage} current={page}/>
          <NavItem label="Cursos" page="cursos" setPage={setPage} current={page}/>
          <NavItem label="Galeria" page="galeria" setPage={setPage} current={page}/>
          <NavItem label="Ao Vivo" page="aovivo" setPage={setPage} current={page}/>
          <NavItem label="Sobre" page="sobre" setPage={setPage} current={page}/>
        </nav>
      </header>
      <main className="p-6">
        {page==='home' && <div><h2 className="text-2xl">Bem-vindo</h2><p>Conteúdo fictício de exemplo</p></div>}
        {page==='eventos' && <div><h2 className="text-2xl">Eventos</h2><ul><li>Culto de Domingo - 18h</li><li>Consolidação - 03/10</li></ul></div>}
        {page==='sermoes' && <div><h2 className="text-2xl">Sermões</h2><iframe className="w-full h-64" src="https://www.youtube.com/embed/dQw4w9WgXcQ" title="Sermão exemplo" allowFullScreen></iframe></div>}
        {page==='celulas' && <div><h2 className="text-2xl">Células</h2><p>Quartas às 20h em Itaquera</p></div>}
        {page==='doacoes' && <div><h2 className="text-2xl">Doações PIX</h2><p>Use a chave PIX fictícia: pix@igreja.com</p></div>}
        {page==='oracoes' && <div><h2 className="text-2xl">Pedidos de Oração</h2><p>Pedido fictício: Orem pela igreja</p></div>}
        {page==='membros' && <div><h2 className="text-2xl">Membros</h2><p>Exemplo: João Silva</p></div>}
        {page==='voluntarios' && <div><h2 className="text-2xl">Voluntários</h2><p>Exemplo: Maria Souza - Ministério de Louvor</p></div>}
        {page==='cursos' && <div><h2 className="text-2xl">Cursos</h2><p>Escola Bíblica - Domingo 10h</p></div>}
        {page==='galeria' && <div><h2 className="text-2xl">Galeria</h2><p>Link do Google Drive ainda não configurado.</p></div>}
        {page==='aovivo' && <div><h2 className="text-2xl">Transmissão ao Vivo</h2><p>Link ainda não configurado.</p></div>}
        {page==='sobre' && <div><h2 className="text-2xl">Sobre</h2><p>Igreja Cristã Primeiro Amor - Itaquera e Guaianases.</p></div>}
      </main>
    </div>
  )
}
