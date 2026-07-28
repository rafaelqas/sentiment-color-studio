(function () {
  const tools = [
    ["color-wheel.html", "🎨", "colorWheelToolName", "colorWheelToolDescription", "Roda de Cores", "Seletor interativo de cores com esquemas harmoniosos"],
    ["color-converter.html", "🔁", "colorConverterToolName", "colorConverterToolDescription", "Conversor de Cores", "Conversor HEX, RGB, HSL e CMYK em tempo real"],
    ["contrast-checker.html", "🔍", "contrastCheckerToolName", "contrastCheckerToolDescription", "Verificador de Contraste", "Verificação WCAG entre texto e fundo"],
    ["daltonism-simulator.html", "👁️", "daltonismToolName", "daltonismToolDescription", "Simulador de Daltonismo", "Simule diferentes tipos de visão de cores"],
    ["map-palette-generator.html", "🗺️", "mapPaletteToolName", "mapPaletteToolDescription", "Paletas para Mapas", "Cores distintas para mapas e infográficos"],
    ["gradient-generator.html", "🌈", "gradientToolName", "gradientToolDescription", "Gerador de Gradientes", "Crie gradientes CSS lineares e radiais"],
    ["palette-comparator.html", "⚖️", "comparatorToolName", "comparatorToolDescription", "Comparador de Paletas e Cores", "Compare paletas ou pares de cores lado a lado"],
    ["image-color-extractor.html", "IMG", "imageExtractorToolName", "imageExtractorToolDescription", "Extrair Cores de Imagem", "Extraia cores dominantes de uma imagem"],
    ["custom-palette.html", "🧩", "customCreatorToolName", "customCreatorToolDescription", "Criador de Paleta", "Monte e salve uma paleta manualmente"],
    ["chart-palette-generator.html", "📊", "chartToolName", "chartToolDescription", "Paletas para Gráficos", "Gere cores legíveis para barras e linhas"],
    ["ui-palette-generator.html", "🖥️", "uiToolName", "uiToolDescription", "Paletas para UI/UX", "Crie tokens para interfaces claras e escuras"],
    ["social-palette-generator.html", "📱", "socialToolName", "socialToolDescription", "Paletas para Redes Sociais", "Cores vibrantes para conteúdo e campanhas"]
  ];

  window.VIBE_TOOLS = tools;

  function toolHref(file) {
    return document.documentElement.dataset.localizedRoutes === "true"
      ? file.replace(/\.html$/i, "")
      : file;
  }

  function renderTools() {
    document.querySelectorAll(".tools-list").forEach((list) => {
      list.innerHTML = tools.map(([file, icon, nameKey, descriptionKey, name, description]) => `
        <a href="${toolHref(file)}" class="tool-card">
          <div class="tool-icon" aria-hidden="true">${icon}</div>
          <div class="tool-info">
            <h3 class="tool-name" data-translate="${nameKey}">${name}</h3>
            <p class="tool-description" data-translate="${descriptionKey}">${description}</p>
          </div>
        </a>
      `).join("");
    });
  }

  window.renderVibeTools = renderTools;
  document.addEventListener("sentiment-shell-ready", renderTools);

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", renderTools);
  } else {
    renderTools();
  }
})();
