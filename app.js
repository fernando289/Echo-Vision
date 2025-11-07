let sessao = document.getElementById('teste');
let fechar = document.getElementById('fechar');
function exibirTextoNaTela(tag, texto, Tag, Texto) {
      let titulo = document.querySelector(tag);
      titulo.innerHTML = texto;
      let descricao = document.querySelector(Tag);
      descricao.innerHTML = Texto;
    }
    function baixaVisao() {
      exibirTextoNaTela('.teste h3', 'Baixa Visão', '.teste p', 'A baixa visão é quando a pessoa ainda possui algum resíduo visual, mas apresenta dificuldades para enxergar detalhes, mesmo usando óculos ou lentes. Essa condição pode se manifestar como visão embaçada, visão em túnel (enxerga apenas o centro), perda da visão central (enxerga apenas as laterais) ou sensibilidade à luz. Entre as principais causas estão glaucoma, degeneração macular, retinopatia diabética e retinose pigmentar.Apesar das limitações, pessoas com baixa visão podem se adaptar com o uso de recursos ópticos especiais, fontes ampliadas, lupas eletrônicas e tecnologias assistivas, mantendo grande autonomia.');
      sessao.style.display = "block";
      fechar.style.display = "block";
    }

    function Cegueira() {
      exibirTextoNaTela('.teste h3', 'Cegueira', '.teste p', 'A cegueira representa a ausência total da visão ou a capacidade de perceber apenas luz e sombra, sem distinguir formas ou cores. Essa condição pode ter diferentes origens, como doenças oculares não tratadas, traumatismos, infecções ou complicações de outras enfermidades, como o diabetes. Pessoas cegas utilizam recursos como o sistema Braille, bengala branca, cães-guia e softwares leitores de tela, que permitem acesso à educação, leitura e comunicação digital.');
      sessao.style.display = "block";
      fechar.style.display = "block";
    }
    function CegueiraCongenita() {
      exibirTextoNaTela('.teste h3', 'Cegueira Congênita', '.teste p', 'A cegueira congênita está presente desde o nascimento e geralmente ocorre devido a fatores genéticos, má-formações oculares ou infecções durante a gestação, como a rubéola congênita. Por ser uma condição vivida desde cedo, a pessoa tende a desenvolver de forma mais aguçada outros sentidos, como o tato e a audição. O aprendizado costuma envolver métodos sensoriais e táteis desde a infância, com apoio de educadores especializados.');
      sessao.style.display = "block";
      fechar.style.display = "block";
    }
    function CegueiraAdquirida() {
      exibirTextoNaTela('.teste h3', 'Cegueira Congênita', '.teste p', 'A cegueira adquirida surge ao longo da vida, em consequência de doenças, acidentes ou envelhecimento. Doenças como glaucoma, catarata não tratada, retinopatia diabética e descolamento de retina estão entre as principais causas. Diferente da cegueira congênita, quem perde a visão após enxergar passa por um processo de adaptação emocional e prática, aprendendo novas formas de orientação, leitura e convivência com o ambiente.');
      sessao.style.display = "block";
      fechar.style.display = "block";
    }

    function Fechar(){
      sessao.style.display = "none";
      fechar.style.display = "none";
    }