// js/main.js

const App = {
    currentStep: 0,

    init() {
        UI.renderStep(0);
    },

    async next() {
        const step = UI.steps[this.currentStep];
        
        // Validação
        const validation = step.validate();
        if (validation !== true) {
            // Pequeno feedback visual usando alert por enquanto
            alert(validation || "Por favor, preencha corretamente."); 
            return;
        }

        // Se for o último passo, envia
        if (this.currentStep === UI.steps.length - 1) {
            await this.finish();
            return;
        }

        // Avança
        this.currentStep++;
        UI.renderStep(this.currentStep);
    },

    prev() {
        if (this.currentStep > 0) {
            this.currentStep--;
            UI.renderStep(this.currentStep);
        }
    },

    async finish() {
        UI.renderLoading();
        try {
            const result = await DataManager.submitSimulation();
            setTimeout(() => {
                UI.renderResults(result);
            }, 800);
        } catch (error) {
            console.error(error);
            UI.contentArea.innerHTML = `
                <div class="text-center p-6 text-red-600">
                    <h3 class="font-bold mb-2">Erro de conexão</h3>
                    <p>Não foi possível calcular. Tente novamente.</p>
                    <button class="btn-secondary mt-4" onclick="location.reload()">Reiniciar</button>
                </div>
            `;
        }
    }
};

window.app = App;

document.addEventListener('DOMContentLoaded', () => {
    App.init();
});