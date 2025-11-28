// js/data.js

const SUPABASE_URL = "https://mivgqkiucmqypxqrclrg.supabase.co";
const SUPABASE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1pdmdxa2l1Y21xeXB4cXJjbHJnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQxNzY0MzksImV4cCI6MjA3OTc1MjQzOX0.INrWiRr9ApW_CwYlCra9PVDfwt2aT7N7XSHwbsU9G1M";

const _supabase = supabase.createClient(SUPABASE_URL, SUPABASE_KEY, {
    db: { schema: 'mcmv' }
});

const DataManager = {
    state: {
        renda_bruta: 0,
        valor_imovel: 0,
        tipo_imovel: '',
        possui_imovel: false,
        uso_fgts: false,
        tem_dependentes: false
    },

    setAnswer(key, value) {
        this.state[key] = value;
    },

    async submitSimulation() {
        try {
            const { data, error } = await _supabase
                .rpc('calcular_financiamento', {
                    p_renda_bruta: parseFloat(this.state.renda_bruta),
                    p_valor_imovel: parseFloat(this.state.valor_imovel),
                    p_tipo_imovel: this.state.tipo_imovel,
                    p_possui_imovel: this.state.possui_imovel,
                    p_uso_fgts: this.state.uso_fgts,
                    p_tem_dependentes: this.state.tem_dependentes
                });

            if (error) {
                console.error("Supabase Error:", error); 
                throw error;
            }
            return data;
        } catch (err) {
            throw err;
        }
    }
};