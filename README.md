# 🖥️ Lab de Redes — Zabbix & VMs

> Roteiro de Aula Prática — Laboratório de Redes e Monitoramento com Máquinas Virtuais

Página web interativa e didática para acompanhamento de laboratório de Infraestrutura de TI, cobrindo a criação de um ambiente virtualizado com **Zabbix Appliance**, **Windows 11 Pro** e **Ubuntu 22.04** no VirtualBox.

## 🌐 Acesse Online

**GitHub Pages:** [https://rafaelacorrea81.github.io/lab-zabbix/](https://rafaelacorrea81.github.io/lab-zabbix/)

---

## 📖 Sobre o Projeto
Este repositório contém um material didático interativo em formato web desenvolvido para o ensino prático de Infraestrutura e Redes. O roteiro guia os alunos na construção de um ambiente virtualizado de monitoramento corporativo, simulando uma infraestrutura real utilizando **Zabbix Appliance**, **Windows 11 Pro** e **Linux**, isolados através do Oracle VirtualBox.

Focado na Educação Profissional e Tecnológica, o front-end (HTML/CSS/JS) foi desenhado para oferecer uma experiência de leitura clara e interativa. Ele inclui recursos como botões de cópia rápida para comandos de terminal e navegação em abas, facilitando o acompanhamento passo a passo durante os laboratórios práticos.

## 🎯 Objetivos de Aprendizagem
O roteiro conduz o aluno a dominar os seguintes conceitos na prática:
* **Virtualização e Segurança:** Configuração de placas e redes isoladas (NAT vs. Rede Interna) no VirtualBox.
* **Infraestrutura Ágil:** Implantação rápida e configuração de IPs estáticos no Zabbix Appliance via console.
* **Agentes de Monitoramento:** Instalação, liberação de firewall e configuração do Zabbix Agent 2 em clientes Windows 11 Pro e distribuições Linux.
* **Análise Visual:** Adição de Hosts no painel, aplicação de Templates e visualização de consumo de CPU/Memória através de testes de estresse em tempo real.

---

## 📋 Conteúdo do Laboratório

| Fase | Tema | Duração |
|------|------|---------|
| 01 | Preparando o Hardware Virtual (VirtualBox) | ~20 min |
| 02 | Instalando os Sistemas Operacionais | ~60 min |
| 03 | Configurando Endereços IP (estáticos) | ~40 min |
| 04 | Acessando o Painel Zabbix Appliance | ~20 min |
| 05 | Instalando Zabbix Agent 2 nos Clientes | ~30 min |
| 06 | Adicionando Hosts e Monitorando | ~30 min |
| 07 | Stress Test e Avaliação Prática | ~30 min |

**Carga horária total estimada:** 4 horas

---

## 🛠️ Tecnologias Utilizadas

**Stack do Material Didático:**
- HTML5 Semântico
- CSS3 (Layout responsivo, dark mode e focado em documentação técnica)
- JavaScript (Interatividade de abas, checklist de progresso e cópia de comandos)

**Stack do Laboratório (Requisitos):**
- **Hypervisor:** Oracle VirtualBox 7.x
- **Servidor:** Zabbix Appliance 7.0 LTS (AlmaLinux)
- **Cliente 1:** Windows 11 Pro
- **Cliente 2:** Ubuntu 22.04 Desktop
- **Monitoramento:** Zabbix Server + Zabbix Agent 2

---

## 🚀 Como usar esta página localmente

1. Clone este repositório para sua máquina local:
   ```bash
   git clone https://github.com/rafaelacorrea81/lab-zabbix.git
   ```
2. Abra o arquivo `index.html` em qualquer navegador moderno.

### Funcionalidades interativas da página:
- ✅ Botão **Copiar Código** em todos os blocos de terminal.
- 📑 **Sistema de Abas** separando instruções Windows / Linux.
- ☑️ **Checklist de Entregáveis** com barra de progresso em tempo real.
- 🔍 **Scroll Spy** — navegação lateral que destaca a seção ativa.
- 📐 Design totalmente responsivo (desktop e mobile).

---

## 📁 Estrutura do Repositório

```
/
├── index.html      ← Página principal do laboratório
├── style.css       ← Estilos e design visual (Premium Dark Theme)
├── script.js       ← Regras de interatividade e progresso
├── .nojekyll       ← Evita processamento do Jekyll pelo GitHub Pages
└── README.md       ← Este arquivo de documentação
```

---

## 📄 Licença

Material didático de uso livre para fins educacionais.
