import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  template: `
    <main class="home-page">
      <header class="topbar">
        <a class="brand" routerLink="/" aria-label="Página inicial">
          <span class="brand-mark" aria-hidden="true">F</span>
          <span>People<span class="brand-accent">Desk</span></span>
        </a>
        <a class="top-link" routerLink="/funcionarios">Área de funcionários <span aria-hidden="true">↗</span></a>
      </header>

      <section class="hero">
        <div class="hero-copy">
          <p class="eyebrow"><span></span> ORGANIZAÇÃO SIMPLES, EQUIPE FORTE</p>
          <h1>As pessoas são o começo de <span>tudo.</span></h1>
          <p class="description">Reúna as informações da sua equipe em um só lugar e deixe a rotina mais organizada.</p>
          <a class="primary-link" routerLink="/funcionarios">Cadastrar funcionário <span aria-hidden="true">→</span></a>
          <p class="helper">Leva só alguns minutos para começar.</p>
        </div>

        <div class="preview" aria-label="Prévia do painel de equipe">
          <div class="preview-top"><div><span class="status-dot"></span> PAINEL DA EQUIPE</div><span class="more">•••</span></div>
          <div class="preview-heading"><div><p class="preview-label">SEU ESPAÇO DE TRABALHO</p><h2>Equipe organizada</h2></div><span class="people-icon" aria-hidden="true">✳</span></div>
          <div class="preview-row"><span class="avatar avatar-one">A</span><div class="person"><strong>Dados centralizados</strong><span>Informações em um só lugar</span></div><span class="check">✓</span></div>
          <div class="preview-row"><span class="avatar avatar-two">+</span><div class="person"><strong>Cadastro rápido</strong><span>Adicione novos funcionários</span></div><span class="arrow">↗</span></div>
          <div class="preview-footer"><span class="mini-avatars"><i>F</i><i>+</i></span><span>Um jeito mais simples de cuidar da equipe</span></div>
        </div>
      </section>

      <footer class="bottom-note"><span>GESTÃO DE PESSOAS</span><span>Clareza para o dia a dia <b>✳</b></span></footer>
    </main>
  `,
  styles: [`
    :host { display:block; min-height:100vh; color:#17251f; font-family:Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; }
    * { box-sizing:border-box; }
    .home-page { min-height:100vh; overflow:hidden; padding:0 clamp(24px, 8vw, 120px); background:radial-gradient(ellipse at 83% 45%, #e2eee5 0, #e2eee5 17%, transparent 17.2%), #f8f8f3; }
    .topbar { height:88px; display:flex; align-items:center; justify-content:space-between; max-width:1180px; margin:0 auto; border-bottom:1px solid #e5e9e0; }
    .brand { display:flex; align-items:center; gap:11px; color:#17251f; text-decoration:none; font-size:18px; font-weight:750; letter-spacing:-.6px; }
    .brand-mark { width:34px; height:34px; display:grid; place-items:center; border-radius:11px; color:#fff; background:#277153; font-family:Georgia,serif; font-size:21px; }
    .brand-accent { color:#37845f; }
    .top-link { color:#34453b; text-decoration:none; font-size:13px; font-weight:650; }
    .top-link span { margin-left:6px; color:#38845e; }
    .hero { max-width:1180px; min-height:calc(100vh - 156px); margin:0 auto; display:grid; grid-template-columns:1fr .88fr; align-items:center; gap:clamp(44px, 8vw, 120px); padding:64px 0 72px; }
    .hero-copy { max-width:540px; }
    .eyebrow { display:flex; align-items:center; gap:9px; color:#52705e; font-size:10px; font-weight:800; letter-spacing:1.55px; }
    .eyebrow span,.status-dot { width:8px; height:8px; border-radius:50%; background:#58a77b; box-shadow:0 0 0 4px #58a77b1c; }
    h1 { margin:22px 0 20px; max-width:560px; color:#17251f; font-family:Georgia, "Times New Roman", serif; font-size:clamp(46px, 6vw, 76px); font-weight:500; line-height:1.02; letter-spacing:-3.1px; }
    h1 span { color:#39825e; font-style:italic; }
    .description { max-width:430px; margin:0; color:#69776d; font-size:16px; line-height:1.75; }
    .primary-link { min-height:52px; width:max-content; display:inline-flex; align-items:center; gap:30px; margin-top:32px; padding:0 20px; border-radius:9px; color:#fff; background:#277153; box-shadow:0 8px 20px #27715326; text-decoration:none; font-size:14px; font-weight:700; transition:transform .18s ease, background .18s ease, box-shadow .18s ease; }
    .primary-link:hover { transform:translateY(-2px); background:#1f6247; box-shadow:0 11px 24px #27715335; }
    .primary-link:focus-visible,.top-link:focus-visible,.brand:focus-visible { outline:3px solid #78b796; outline-offset:4px; }
    .primary-link span { font-size:19px; }
    .helper { margin:13px 0 0; color:#879188; font-size:12px; }
    .preview { position:relative; width:100%; max-width:440px; justify-self:end; padding:25px; border:1px solid #e6eae1; border-radius:18px; background:#fff; box-shadow:0 26px 70px #1a39241a; transform:rotate(1deg); }
    .preview::before { position:absolute; z-index:-1; content:""; inset:14px -13px -13px 14px; border:1px solid #dce8dc; border-radius:19px; }
    .preview-top,.preview-heading,.preview-row,.preview-footer { display:flex; align-items:center; }
    .preview-top { justify-content:space-between; padding-bottom:22px; color:#738078; font-size:9px; font-weight:800; letter-spacing:1.15px; }
    .preview-top div { display:flex; align-items:center; gap:9px; }
    .status-dot { width:7px; height:7px; box-shadow:none; }
    .more { color:#a8b2a9; letter-spacing:2px; }
    .preview-heading { justify-content:space-between; padding:19px 0 23px; border-top:1px solid #edf0eb; }
    .preview-label { margin:0 0 7px; color:#91a095; font-size:8px; font-weight:800; letter-spacing:1.1px; }
    .preview-heading h2 { margin:0; font-family:Georgia,serif; font-size:23px; font-weight:500; letter-spacing:-.4px; }
    .people-icon { width:41px; height:41px; display:grid; place-items:center; border-radius:13px; color:#32805a; background:#edf5ed; font-size:22px; }
    .preview-row { gap:12px; min-height:68px; padding:10px 0; border-top:1px solid #edf0eb; }
    .avatar { width:36px; height:36px; flex:0 0 36px; display:grid; place-items:center; border-radius:11px; font-size:13px; font-weight:750; }
    .avatar-one { color:#367657; background:#e6f1e7; }
    .avatar-two { color:#a56a36; background:#f6eee2; font-size:20px; font-weight:400; }
    .person { display:grid; gap:4px; }
    .person strong { color:#35463b; font-size:12px; }
    .person span { color:#8b968d; font-size:10px; }
    .check,.arrow { margin-left:auto; color:#438763; font-size:15px; }
    .preview-footer { gap:11px; margin-top:9px; padding-top:17px; border-top:1px solid #edf0eb; color:#8b968d; font-size:10px; }
    .mini-avatars { display:flex; padding-left:3px; }
    .mini-avatars i { width:23px; height:23px; display:grid; place-items:center; margin-left:-3px; border:2px solid white; border-radius:50%; color:white; background:#6a9b78; font-size:8px; font-style:normal; font-weight:700; }
    .mini-avatars i+ i { color:#477558; background:#e4efe4; }
    .bottom-note { max-width:1180px; min-height:68px; display:flex; align-items:center; justify-content:space-between; margin:0 auto; border-top:1px solid #e5e9e0; color:#909a91; font-size:9px; font-weight:750; letter-spacing:1.35px; }
    .bottom-note span+span { color:#6e7c71; font-size:11px; font-weight:500; letter-spacing:0; }
    .bottom-note b { margin-left:7px; color:#39825e; font-size:14px; }
    @media (max-width:850px) { .home-page { padding:0 28px; } .hero { grid-template-columns:1fr .9fr; gap:34px; } h1 { font-size:clamp(44px, 7vw, 62px); } .preview { padding:20px; } }
    @media (max-width:650px) { .topbar { height:72px; } .top-link { font-size:12px; } .hero { min-height:auto; grid-template-columns:1fr; gap:52px; padding:62px 0 60px; } .hero-copy { max-width:520px; } h1 { max-width:460px; font-size:clamp(48px, 12vw, 68px); letter-spacing:-2px; } .description { font-size:15px; } .preview { max-width:460px; justify-self:center; } .bottom-note { min-height:62px; } }
    @media (max-width:380px) { .home-page { padding:0 19px; } .brand { font-size:16px; } .top-link { font-size:11px; } .preview { padding:17px; } .person span { font-size:9px; } }
    @media (prefers-reduced-motion:reduce) { *,*::before,*::after { scroll-behavior:auto !important; transition:none !important; } }
  `],
})
export class HomePage {}