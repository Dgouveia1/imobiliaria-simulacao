// js/ui.js

// Número do WhatsApp Atualizado
const WHATSAPP_NUMBER = "5517997035595"; 

const UI = {
    contentArea: document.getElementById('content-area'),
    progressBar: document.getElementById('progress-bar'),
    stepIndicator: document.getElementById('step-indicator'),
    btnNext: document.getElementById('btn-next'),
    btnBack: document.getElementById('btn-back'),
    
    // Armazena dados temporários
    formData: {
        renda: 0,
        imovel: 0,
        tipo: '',
        possui_imovel: false,
        fgts: false,
        dependentes: false
    },
    
    steps: [
        {
            id: 'welcome',
            html: `
                <div class="fade-in flex flex-col items-center text-center h-full justify-center pb-10">
                    <div class="w-24 h-24 bg-slate-900 rounded-3xl flex items-center justify-center mb-6 shadow-2xl shadow-slate-200 border-4 border-white relative">
                        <div class="absolute inset-0 rounded-3xl border border-gold opacity-30 animate-pulse"></div>
                        <i data-lucide="home" class="w-10 h-10 text-gold"></i>
                    </div>
                    
                    <h2 class="text-3xl font-extrabold text-slate-900 mb-2">Simulador Kiko Bim</h2>
                    <p class="text-slate-500 text-base mb-8 max-w-[260px]">Descubra o poder do Minha Casa Minha Vida para realizar seu sonho.</p>
                    
                    <div class="w-full bg-slate-50 p-6 rounded-2xl border border-slate-100 text-left space-y-4 shadow-inner">
                        <div class="flex gap-4 items-start">
                            <div class="bg-blue-100 p-2 rounded-xl text-blue-600 mt-1">
                                <i data-lucide="calculator" class="w-5 h-5"></i>
                            </div>
                            <div>
                                <h3 class="font-bold text-slate-800">Resultado Instantâneo</h3>
                                <p class="text-sm text-slate-500 mt-1">
                                    Simule entrada e parcelas com base na sua renda atual.
                                </p>
                            </div>
                        </div>
                    </div>
                    <p class="text-[10px] text-slate-400 mt-6 uppercase tracking-wider font-semibold">Simulação de Referência</p>
                </div>
            `,
            validate: () => true
        },
        {
            id: 'renda',
            html: `
                <div class="fade-in flex flex-col items-center pt-4">
                    <div class="bg-green-100 p-3 rounded-full mb-4 text-green-700">
                        <i data-lucide="wallet" class="w-8 h-8"></i>
                    </div>
                    <label class="form-label">Qual a Renda Bruta?</label>
                    <p class="form-helper">Soma dos salários de todos os participantes (sem descontos).</p>
                    
                    <div class="input-currency-wrapper mb-10 mt-4">
                        <span class="input-currency-symbol">R$</span>
                        <input type="tel" id="input-renda" class="form-input" placeholder="0,00" onkeyup="UI.maskCurrency(this)" inputmode="numeric">
                    </div>

                    <div class="bg-yellow-50 p-4 rounded-xl border border-yellow-100 text-sm text-yellow-800 flex gap-3 items-center w-full">
                        <i data-lucide="info" class="w-5 h-5 shrink-0"></i>
                        <span class="leading-tight">Considere o valor bruto do holerite.</span>
                    </div>
                </div>
            `,
            validate: () => {
                const val = UI.getCurrencyValue('input-renda');
                if (val < 1000) return "Informe uma renda válida acima de R$ 1.000";
                UI.formData.renda = val;
                DataManager.setAnswer('renda_bruta', val);
                return true;
            }
        },
        {
            id: 'valor_imovel',
            html: `
                <div class="fade-in flex flex-col items-center pt-4">
                    <div class="bg-blue-100 p-3 rounded-full mb-4 text-blue-700">
                        <i data-lucide="tag" class="w-8 h-8"></i>
                    </div>
                    <label class="form-label">Valor do Imóvel</label>
                    <p class="form-helper">Qual o valor de venda do imóvel que você deseja?</p>
                    
                    <div class="input-currency-wrapper mb-10 mt-4">
                        <span class="input-currency-symbol">R$</span>
                        <input type="tel" id="input-imovel" class="form-input" placeholder="0,00" onkeyup="UI.maskCurrency(this)" inputmode="numeric">
                    </div>
                </div>
            `,
            validate: () => {
                const val = UI.getCurrencyValue('input-imovel');
                if (val < 50000) return "Valor mínimo de R$ 50.000";
                UI.formData.imovel = val;
                DataManager.setAnswer('valor_imovel', val);
                return true;
            }
        },
        {
            id: 'tipo_imovel',
            html: `
                <div class="fade-in pt-2">
                    <label class="form-label mb-6">Tipo do Imóvel</label>
                    
                    <!-- Grid Layout Moderno -->
                    <div class="grid grid-cols-2 gap-3">
                        <label class="option-card flex flex-col items-center text-center gap-2 h-32 justify-center" onclick="UI.selectCard(this)">
                            <input type="radio" name="tipo" value="novo" checked>
                            <div class="bg-slate-100 p-2 rounded-lg text-slate-600 mb-1">
                                <i data-lucide="sparkles" class="w-6 h-6"></i>
                            </div>
                            <span class="font-bold text-slate-800 text-sm">Novo</span>
                            <div class="card-indicator hidden"></div> <!-- Indicator oculto p/ visual clean -->
                        </label>

                        <label class="option-card flex flex-col items-center text-center gap-2 h-32 justify-center" onclick="UI.selectCard(this)">
                            <input type="radio" name="tipo" value="usado">
                            <div class="bg-slate-100 p-2 rounded-lg text-slate-600 mb-1">
                                <i data-lucide="key" class="w-6 h-6"></i>
                            </div>
                            <span class="font-bold text-slate-800 text-sm">Usado</span>
                            <div class="card-indicator hidden"></div>
                        </label>

                        <!-- Full width na ultima opção -->
                        <label class="option-card col-span-2 flex flex-row items-center justify-center gap-4 py-4" onclick="UI.selectCard(this)">
                            <input type="radio" name="tipo" value="construcao">
                            <div class="bg-slate-100 p-2 rounded-lg text-slate-600">
                                <i data-lucide="hard-hat" class="w-6 h-6"></i>
                            </div>
                            <span class="font-bold text-slate-800 text-sm">Construção (Terreno + Obra)</span>
                            <div class="card-indicator hidden"></div>
                        </label>
                    </div>
                </div>
            `,
            validate: () => {
                const el = document.querySelector('input[name="tipo"]:checked');
                UI.formData.tipo = el.value;
                DataManager.setAnswer('tipo_imovel', el.value);
                return true;
            }
        },
        {
            id: 'possui_imovel',
            html: `
                <div class="fade-in pt-4 text-center">
                    <label class="form-label mb-2">Possui Imóvel?</label>
                    <p class="form-helper">Você já tem imóvel registrado em seu nome?</p>
                    
                    <div class="grid grid-cols-2 gap-4 mt-8">
                        <label class="option-card flex-col items-center justify-center p-6 text-center h-40 gap-4 transition-all" onclick="UI.selectCard(this)">
                            <input type="radio" name="possui_imovel" value="true">
                            <div class="icon-box bg-slate-50 p-4 rounded-2xl text-slate-400 transition-colors">
                                <i data-lucide="check" class="w-8 h-8"></i>
                            </div>
                            <span class="font-bold text-slate-600 text-lg">Sim</span>
                        </label>

                        <label class="option-card selected flex-col items-center justify-center p-6 text-center h-40 gap-4 transition-all" onclick="UI.selectCard(this)">
                            <input type="radio" name="possui_imovel" value="false" checked>
                            <div class="icon-box bg-slate-50 p-4 rounded-2xl text-slate-400 transition-colors">
                                <i data-lucide="x" class="w-8 h-8"></i>
                            </div>
                            <span class="font-bold text-slate-600 text-lg">Não</span>
                        </label>
                    </div>
                </div>
            `,
            validate: () => {
                const val = document.querySelector('input[name="possui_imovel"]:checked').value === 'true';
                UI.formData.possui_imovel = val;
                DataManager.setAnswer('possui_imovel', val);
                return true;
            }
        },
        {
            id: 'fgts',
            html: `
                <div class="fade-in pt-4 text-center">
                    <label class="form-label mb-2">Uso do FGTS</label>
                    <p class="form-helper">Você tem 3 anos ou mais de carteira assinada (somando todos os empregos)?</p>
                    
                    <div class="grid grid-cols-2 gap-4 mt-8">
                        <label class="option-card selected flex-col items-center justify-center p-6 text-center h-40 gap-4" onclick="UI.selectCard(this)">
                            <input type="radio" name="fgts" value="true" checked>
                            <div class="icon-box bg-slate-50 p-4 rounded-2xl text-slate-400 transition-colors">
                                <i data-lucide="briefcase" class="w-8 h-8"></i>
                            </div>
                            <span class="font-bold text-slate-600 text-lg">Sim</span>
                        </label>

                        <label class="option-card flex-col items-center justify-center p-6 text-center h-40 gap-4" onclick="UI.selectCard(this)">
                            <input type="radio" name="fgts" value="false">
                            <div class="icon-box bg-slate-50 p-4 rounded-2xl text-slate-400 transition-colors">
                                <i data-lucide="x" class="w-8 h-8"></i>
                            </div>
                            <span class="font-bold text-slate-600 text-lg">Não</span>
                        </label>
                    </div>
                </div>
            `,
            validate: () => {
                const val = document.querySelector('input[name="fgts"]:checked').value === 'true';
                UI.formData.fgts = val;
                DataManager.setAnswer('uso_fgts', val);
                return true;
            }
        },
        {
            id: 'dependentes',
            html: `
                <div class="fade-in pt-4 text-center">
                    <label class="form-label mb-2">Dependentes</label>
                    <p class="form-helper">Possui filhos menores ou dependentes legais?</p>
                    
                    <div class="grid grid-cols-2 gap-4 mt-8">
                        <label class="option-card flex-col items-center justify-center p-6 text-center h-40 gap-4" onclick="UI.selectCard(this)">
                            <input type="radio" name="dep" value="true">
                            <div class="icon-box bg-slate-50 p-4 rounded-2xl text-slate-400 transition-colors">
                                <i data-lucide="baby" class="w-8 h-8"></i>
                            </div>
                            <span class="font-bold text-slate-600 text-lg">Sim</span>
                        </label>

                        <label class="option-card selected flex-col items-center justify-center p-6 text-center h-40 gap-4" onclick="UI.selectCard(this)">
                            <input type="radio" name="dep" value="false" checked>
                            <div class="icon-box bg-slate-50 p-4 rounded-2xl text-slate-400 transition-colors">
                                <i data-lucide="x" class="w-8 h-8"></i>
                            </div>
                            <span class="font-bold text-slate-600 text-lg">Não</span>
                        </label>
                    </div>
                </div>
            `,
            validate: () => {
                const val = document.querySelector('input[name="dep"]:checked').value === 'true';
                UI.formData.dependentes = val;
                DataManager.setAnswer('tem_dependentes', val);
                return true;
            }
        }
    ],

    renderStep(index) {
        if (index >= this.steps.length) return;
        const step = this.steps[index];
        this.contentArea.innerHTML = step.html;
        
        const progress = ((index + 1) / this.steps.length) * 100;
        this.progressBar.style.width = `${progress}%`;
        this.stepIndicator.innerText = `${index + 1}/${this.steps.length}`;
        
        // Navigation Buttons Logic
        if (index === 0) {
            this.btnBack.classList.add('hidden');
            this.btnNext.innerHTML = 'Começar Agora <i data-lucide="arrow-right" class="w-5 h-5"></i>';
        } else {
            this.btnBack.classList.remove('hidden');
            this.btnNext.innerHTML = 'Continuar <i data-lucide="arrow-right" class="w-5 h-5"></i>';
        }

        if (index === this.steps.length - 1) {
            this.btnNext.innerHTML = 'Ver Resultado <i data-lucide="check-circle" class="w-5 h-5"></i>';
        }

        lucide.createIcons();
    },

    renderLoading() {
        this.contentArea.innerHTML = `
            <div class="flex flex-col items-center justify-center h-full fade-in pb-20">
                <div class="relative">
                    <div class="w-20 h-20 border-4 border-slate-100 rounded-full"></div>
                    <div class="w-20 h-20 border-4 border-gold border-t-transparent rounded-full animate-spin absolute top-0 left-0"></div>
                    <i data-lucide="home" class="w-8 h-8 text-gold absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"></i>
                </div>
                <h3 class="text-xl font-bold text-slate-800 mt-6">Calculando...</h3>
                <p class="text-slate-500 text-center max-w-[200px] mt-2">Buscando as melhores taxas para o seu perfil.</p>
            </div>
        `;
        document.querySelector('footer').classList.add('hidden');
        lucide.createIcons();
    },

    renderResults(data) {
        const fmtMoney = (v) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
        const fmtPercent = (v) => (v * 100).toFixed(2) + '%';
        
        this.lastResult = data;

        if (!data.elegivel) {
            this.contentArea.innerHTML = `
                <div class="text-center py-8 slide-up flex flex-col items-center h-full justify-center pb-20">
                    <div class="bg-red-50 p-6 rounded-full inline-block mb-6">
                        <i data-lucide="alert-circle" class="w-16 h-16 text-red-500"></i>
                    </div>
                    <h2 class="text-3xl font-bold text-slate-800 mb-4">Renda acima do limite</h2>
                    <p class="text-slate-600 mb-8 max-w-xs leading-relaxed">Sua renda familiar está acima do teto para o programa Minha Casa Minha Vida (Faixa 3).</p>
                    <button class="btn-primary w-full" onclick="location.reload()">Nova Simulação</button>
                </div>
            `;
            lucide.createIcons();
            return;
        }

        const html = `
            <div class="slide-up pb-8">
                <!-- Seção de Conferência (Novo) -->
                <div class="bg-slate-50 rounded-xl p-4 mb-6 border border-slate-100 flex justify-between items-center text-xs sm:text-sm">
                    <div>
                        <span class="block text-slate-400 font-semibold uppercase">Valor do Imóvel</span>
                        <span class="block text-slate-800 font-bold text-lg">${fmtMoney(this.formData.imovel)}</span>
                    </div>
                     <div class="text-right">
                        <span class="block text-slate-400 font-semibold uppercase">Financiado</span>
                        <span class="block text-blue-600 font-bold text-lg">${fmtMoney(data.valor_financiado)}</span>
                    </div>
                </div>

                <div class="text-center mb-6">
                    <h2 class="text-2xl font-bold text-slate-800">Resultado da Simulação</h2>
                </div>

                <!-- Card Principal: PARCELA -->
                <div class="bg-slate-900 text-white p-8 rounded-3xl shadow-xl shadow-slate-200 mb-6 relative overflow-hidden text-center transform transition-all hover:scale-[1.02]">
                    <div class="absolute top-0 right-0 p-8 opacity-5">
                        <i data-lucide="calendar-check" class="w-32 h-32"></i>
                    </div>
                    
                    <p class="text-slate-300 text-xs font-bold uppercase tracking-widest mb-3">Primeira Parcela</p>
                    <div class="text-5xl font-extrabold text-gold mb-3 tracking-tighter">${fmtMoney(data.primeira_parcela)}</div>
                    <div class="inline-flex items-center gap-2 bg-white/10 text-white px-4 py-1.5 rounded-full text-xs font-semibold backdrop-blur-sm">
                        <i data-lucide="trending-down" class="w-3 h-3 text-green-400"></i> Parcelas Decrescentes (SAC)
                    </div>
                </div>

                <!-- Card Secundário: ENTRADA -->
                <div class="bg-white border-2 border-slate-100 p-6 rounded-3xl shadow-sm mb-6 flex flex-col gap-1 items-center justify-center text-center">
                    <p class="text-xs text-slate-400 font-bold uppercase tracking-wider">Entrada Necessária</p>
                    <div class="text-3xl font-bold text-slate-800">${fmtMoney(data.entrada_final)}</div>
                    ${data.entrada_final > 0 ? 
                        `<span class="text-[10px] text-slate-400 mt-1">Pode usar FGTS para abater</span>` : 
                        `<span class="text-xs font-bold text-green-600 bg-green-50 px-3 py-1 rounded-full mt-2">Zero Entrada! 🎉</span>`
                    }
                </div>

                <!-- Detalhes em Grid -->
                <div class="grid grid-cols-2 gap-4 mb-8">
                    <div class="bg-slate-50 p-5 rounded-2xl border border-slate-100 flex flex-col items-center text-center gap-2">
                        <div class="bg-green-100 p-2 rounded-full text-green-700 mb-1">
                            <i data-lucide="gift" class="w-5 h-5"></i>
                        </div>
                        <span class="text-xs text-slate-400 font-bold uppercase">Subsídio</span>
                        <div class="text-lg font-bold text-slate-800 leading-none">${fmtMoney(data.subsidio)}</div>
                    </div>
                    <div class="bg-slate-50 p-5 rounded-2xl border border-slate-100 flex flex-col items-center text-center gap-2">
                         <div class="bg-blue-100 p-2 rounded-full text-blue-700 mb-1">
                            <i data-lucide="percent" class="w-5 h-5"></i>
                        </div>
                        <span class="text-xs text-slate-400 font-bold uppercase">Juros Anual</span>
                        <div class="text-lg font-bold text-slate-800 leading-none">${fmtPercent(data.taxa_juros)}</div>
                    </div>
                </div>

                <!-- Call to Action WhatsApp -->
                <div class="space-y-4">
                    <button onclick="UI.shareSimulation()" class="w-full btn-primary bg-[#25D366] hover:bg-[#128C7E] shadow-green-500/20 py-5 text-xl">
                        <i data-lucide="message-circle" class="w-6 h-6"></i> Receber no WhatsApp
                    </button>
                    <button class="w-full btn-secondary py-4 text-base border-0 hover:bg-transparent text-slate-400 hover:text-slate-600" onclick="location.reload()">
                        <i data-lucide="rotate-ccw" class="w-4 h-4"></i> Refazer Simulação
                    </button>
                </div>
            </div>
        `;

        this.contentArea.innerHTML = html;
        document.querySelector('footer').classList.add('hidden'); 
        lucide.createIcons();
    },

    shareSimulation() {
        const data = this.lastResult;
        const form = this.formData;
        const fmtMoney = (v) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
        
        const txtTipo = form.tipo === 'novo' ? 'Novo' : form.tipo === 'usado' ? 'Usado' : 'Construção';
        const txtPossuiImovel = form.possui_imovel ? 'Sim' : 'Não';
        const txtFgts = form.fgts ? 'Sim' : 'Não';
        const txtDep = form.dependentes ? 'Sim' : 'Não';

        let msg = `*🏡 Simulação Kiko Bim Imóveis*\n`;
        msg += `--------------------------------\n`;
        msg += `*👤 PERFIL DO CLIENTE*\n`;
        msg += `💰 Renda Bruta: ${fmtMoney(form.renda)}\n`;
        msg += `🏷️ Valor Imóvel: ${fmtMoney(form.imovel)}\n`;
        msg += `🏠 Tipo: ${txtTipo}\n`;
        msg += `--------------------------------\n`;
        msg += `*✅ RESULTADO*\n`;
        msg += `📉 *1ª Parcela:* ${fmtMoney(data.primeira_parcela)}\n`;
        msg += `🚪 *Entrada:* ${fmtMoney(data.entrada_final)}\n`;
        msg += `🎁 *Subsídio:* ${fmtMoney(data.subsidio)}\n`;
        msg += `🏦 *Financiado:* ${fmtMoney(data.valor_financiado)}\n`;
        msg += `--------------------------------\n`;
        msg += `Gostaria de agendar uma visita!`;

        const encodedMsg = encodeURIComponent(msg);
        const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMsg}`;
        
        window.open(url, '_blank');
    },

    maskCurrency(input) {
        let value = input.value.replace(/\D/g, "");
        value = (value / 100).toFixed(2) + "";
        value = value.replace(".", ",");
        value = value.replace(/(\d)(?=(\d{3})+(?!\d))/g, "$1.");
        input.value = value;
    },

    getCurrencyValue(id) {
        const val = document.getElementById(id).value;
        return parseFloat(val.replace(/\./g, '').replace(',', '.')) || 0;
    },

    selectCard(label) {
        const container = label.parentElement;
        container.querySelectorAll('.option-card').forEach(c => {
            c.classList.remove('selected');
        });
        label.classList.add('selected');
        const radio = label.querySelector('input[type="radio"]');
        if(radio) radio.checked = true;
    }
};