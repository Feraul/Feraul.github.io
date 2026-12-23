/* =====================================================================
   CONTEÚDO DO SITE
   Este é o ÚNICO arquivo que você precisa editar.
   O visual fica em index.html e não precisa ser tocado.

   - APAGAR um item: apague o bloco entre { e }, com a vírgula depois dele.
   - ADICIONAR um item: copie um bloco, cole logo abaixo e troque os textos.
   - Equações usam LaTeX com \\ (duas barras) no lugar de cada barra.
   - Lista vazia, como people: [], faz o bloco sumir do site.
   - Imagens em images/, vídeos em videos/, PDFs e listas em files/.
   ===================================================================== */

const SITE = {

  // ---------- Topo ----------
  name: "Fernando R. L. Contreras",
  // Instituições no canto direito. Para usar o logotipo, ponha o arquivo em
  // images/ e escreva, por exemplo, image: "images/logo-ufpe.png".
  logos: [
    { name: "UFPE", note: "Universidade Federal de Pernambuco", image: "", url: "https://www.ufpe.br" },
    { name: "CAA", note: "Centro Acadêmico do Agreste", image: "", url: "https://www.ufpe.br/caa" },
  ],
  welcomeTitle: "Water, oil and contaminants moving underground",
  welcomeText: "This is my personal page. Here you will find my research on the numerical simulation of porous media, my teaching at UFPE and my publications.",

  // ---------- Profile ----------
  photo: "images/fernando.jpg",
  about: [
    "I am an adjunct professor at the Federal University of Pernambuco, at the Centro Acadêmico do Agreste in Caruaru, where I have taught since 2017. I also did my graduate studies at UFPE.",
    "I develop finite volume methods for flow and transport in porous media, and the simulators that put them to work: groundwater in saturated and unsaturated aquifers, contaminant transport and oil reservoirs.",
    "I care equally about the mathematics and the computation. A new scheme is analysed for stability and convergence, implemented in FlowSim, and tested on benchmark and field problems.",
  ],
  details: [
    { label: "Position", text: "Adjunct Professor" },
    { label: "Location", text: "Centro Acadêmico do Agreste, UFPE\nCaruaru, Pernambuco, Brazil" },
  ],
  email: "fernando.raul@ufpe.br",
  links: [
    { name: "Google Scholar", url: "https://scholar.google.com.br/citations?hl=pt-BR&user=h4_TmtIAAAAJ" },
    { name: "ORCID",          url: "https://orcid.org/0000-0001-6195-0788" },
    { name: "ResearchGate",   url: "https://www.researchgate.net/profile/Fernando-R-L-Contreras" },
    { name: "GitHub",         url: "https://github.com/Feraul" },
    { name: "Lattes",         url: "" },
  ],

  // ---------- Research ----------
  summary: [
    "My work is in numerical analysis and scientific computing for partial differential equations. The rock and soil that hold an aquifer or a reservoir are heterogeneous and anisotropic, and the meshes that describe them are rarely regular. Classical two-point schemes lose accuracy there.",
    "I work on multipoint and nonlinear flux approximations that stay accurate and free of spurious oscillations in those conditions, and couple them to high-order schemes for transport.",
  ],
  keywords: [
    "Finite volume methods",
    "MPFA-D, MPFA-H and MPFA-QL",
    "Nonlinear two-point flux (NL-TPFA)",
    "Richards equation",
    "Groundwater and contaminant transport",
    "Two-phase flow in oil reservoirs",
    "High-order MUSCL schemes",
    "Convergence analysis",
  ],

  // video + poster (primeira imagem). wide: true ocupa a largura toda.
  // PARA TROCAR por um vídeo do FlowSim: suba o .mp4 em videos/, mude o
  // caminho em video e ajuste o texto em note.
  simulations: [
    {
      title: "Contaminant transport",
      video: "videos/contaminant.mp4", poster: "videos/contaminant.jpg", wide: true,
      text: "A constant source releases a solute into an aquifer with random permeability. The plume follows the permeable channels and goes around the tight zones.",
      equation: "\\begin{array}{l}\\displaystyle\\phi \\frac{\\partial c}{\\partial t} + \\nabla\\cdot(c\\,\\vec{v}) - \\nabla\\cdot(\\mathbf{D}\\nabla c) = F \\\\[10pt] \\vec{v} = -K\\nabla p\\end{array}",
      note: "Colour: concentration. Background: permeability.",
    },
    {
      title: "Groundwater flow with wells",
      video: "videos/groundwater.mp4", poster: "videos/groundwater.jpg",
      text: "Hydraulic head in a confined aquifer after two pumping wells (dark) and one injection well (blue) are switched on.",
      equation: "S_s \\frac{\\partial h}{\\partial t} = \\nabla\\cdot(K\\nabla h) + f",
      note: "Blue is high head, orange is low. Contours every metre.",
    },
    {
      title: "Two-phase oil and water flow",
      video: "videos/twophase.mp4", poster: "videos/twophase.jpg",
      text: "Water injected at the lower left corner pushes oil towards the producer at the upper right, leaving oil behind in the low-permeability zones.",
      equation: "\\begin{array}{l}\\displaystyle\\phi\\frac{\\partial S_w}{\\partial t} + \\nabla\\cdot\\big(f_w(S_w)\\,\\vec{v}\\big) = q_w \\\\[10pt] \\vec{v} = -\\lambda_t K\\nabla p\\end{array}",
      note: "Water saturation, from oil (brown) to water (blue).",
    },
    {
      title: "Unsaturated flow",
      video: "videos/richards.mp4", poster: "videos/richards.jpg",
      text: "Rain infiltrates dry sand with two clay lenses. Water ponds on the first lens and spills around its edges.",
      equation: "\\frac{\\partial \\theta(h)}{\\partial t} = \\nabla\\cdot\\big(K(h)\\,\\nabla(h+z)\\big)",
      note: "Water content, from dry (sand) to saturated (dark blue).",
    },
  ],
  simulationsNote: "Illustrative runs on Cartesian grids with a cell-centred two-point finite volume scheme. They show the physics; results with our own schemes are in the figures below and in the publications.",

  // Figuras dos artigos
  figures: [
    { image: "images/contaminant.jpg", caption: "One-dimensional contaminant transport with NL-TPFA and MUSCL-type schemes using different limiters.", reference: "Contreras et al. (2023)" },
    { image: "images/groundwater.jpg", caption: "Hydraulic head on an unstructured triangular mesh, with MPFA-H against the analytical solution.", reference: "Contreras (2024)" },
    { image: "images/reservoir.jpg", caption: "Water saturation in the SPE 10 permeability field with FOU, HOMFV and M-HOMFV coupled to NL-TPFA.", reference: "Contreras (2021)" },
  ],

  software: {
    name: "FlowSim",
    text: "An object-oriented finite volume simulator in MATLAB for flow and transport on unstructured triangular and quadrilateral meshes. One configuration file selects the mesh, the case, the method and the physics.",
    points: [
      "Seven physics modules: single-phase, two-phase, contaminant, groundwater, coupled head and contaminant, Richards, and pure transport",
      "Pressure schemes TPFA, MPFA-D, MPFA-H, MPFA-QL and NLFV-PP",
      "MUSCL transport with MLP, Van Albada, Superbee and Minmod limiters",
      "Wells, gravity and benchmark data such as SPE 10",
    ],
    link: "https://github.com/Feraul/FlowSim",
  },

  // ---------- Teaching ----------
  // files: materiais para baixar, ex. { name: "Exercise list 1", url: "files/lista1.pdf" }
  teaching: [
    {
      course: "Linear Algebra II",
      where: "UFPE, Centro Acadêmico do Agreste",
      text: "Course projects use computational notebooks set in porous media simulation, so students meet linear algebra through real problems.",
      files: [],
    },
    {
      course: "Differential and Integral Calculus 3",
      where: "UFPE, Centro Acadêmico do Agreste. Civil Engineering, 60 hours",
      text: "",
      files: [],
    },
  ],

  // ---------- Publications ----------
  // Conferidas no ORCID e no Crossref em dezembro de 2026.
  publications: [
    { year: 2026, title: "Simulation of aquifers under steady-state conditions using the Multi-Point Flux Approximation with Diamond Stencil (MPFA-D) method", authors: "D. L. A. de Oliveira, A. R. E. Antunes, F. R. L. Contreras", venue: "RBRH", doi: "10.1590/2318-0331.312620250081" },
    { year: 2024, title: "A nonlinear repair technique for the MPFA-D scheme in single-phase flow problems and heterogeneous and anisotropic media", authors: "A. C. Reis de Souza, D. K. E. de Carvalho, T. M. Cavalcante, F. R. L. Contreras, M. G. Edwards, P. R. M. Lyra", venue: "Journal of Computational Physics, 501, 112759", doi: "10.1016/j.jcp.2024.112759" },
    { year: 2023, title: "A high-resolution multidimensional finite volume scheme coupled to a nonlinear two-point flux approximation method for the numerical simulation of groundwater contaminant transport using unstructured 2D meshes", authors: "F. R. L. Contreras, U. A. O. Vaz, G. L. S. S. Pacheco, A. R. E. Antunes, P. R. M. Lyra, D. K. E. Carvalho", venue: "Advances in Water Resources, 181, 104559", doi: "10.1016/j.advwatres.2023.104559" },
    { year: 2022, title: "A very high-order flux reconstruction approach coupled to the MPFA-QL finite volume method for the numerical simulation of oil-water flows in 2D petroleum reservoirs", authors: "G. Galindez-Ramirez, F. R. L. Contreras, D. K. E. Carvalho, P. R. M. Lyra", venue: "Applied Mathematical Modelling", doi: "10.1016/j.apm.2022.02.023" },
    { year: 2021, title: "A linearity-preserving finite volume scheme with a diamond stencil for the simulation of anisotropic and highly heterogeneous diffusion problems using tetrahedral meshes", authors: "R. J. M. de Lira Filho, S. R. dos Santos, T. M. Cavalcante, F. R. L. Contreras, P. R. M. Lyra, D. K. E. de Carvalho", venue: "Computers & Structures", doi: "10.1016/j.compstruc.2021.106510" },
    { year: 2021, title: "A non-linear finite volume method coupled with a modified higher order MUSCL-type method for the numerical simulation of two-phase flows in non-homogeneous and non-isotropic oil reservoirs", authors: "F. R. L. Contreras, D. K. E. Carvalho, G. Galindez-Ramirez, P. R. M. Lyra", venue: "Computers & Mathematics with Applications", doi: "10.1016/j.camwa.2021.03.023" },
    { year: 2020, title: "A multipoint flux approximation with diamond stencil finite volume scheme for the two-dimensional simulation of fluid flows in naturally fractured reservoirs using a hybrid-grid method", authors: "T. M. Cavalcante, F. R. L. Contreras, P. R. M. Lyra, D. K. E. de Carvalho", venue: "International Journal for Numerical Methods in Fluids", doi: "10.1002/fld.4829" },
    { year: 2020, title: "A Multiscale Control Volume framework using the Multiscale Restriction Smooth Basis and a non-orthodox Multi-Point Flux Approximation for the simulation of two-phase flows on truly unstructured grids", authors: "A. C. R. de Souza, L. M. C. Barbosa, F. R. L. Contreras, P. R. M. Lyra, D. K. E. de Carvalho", venue: "Journal of Petroleum Science and Engineering", doi: "10.1016/j.petrol.2019.106851" },
    { year: 2020, title: "Numerical simulation of two-phase flows in 2-D petroleum reservoirs using a very high-order CPR method coupled to the MPFA-D finite volume scheme", authors: "G. Galindez-Ramirez, F. R. L. Contreras, D. K. E. Carvalho, P. R. M. Lyra", venue: "Journal of Petroleum Science and Engineering", doi: "10.1016/j.petrol.2020.107220" },
    { year: 2019, title: "A new multipoint flux approximation method with a quasi-local stencil (MPFA-QL) for the simulation of diffusion problems in anisotropic and heterogeneous media", authors: "F. R. L. Contreras, P. R. M. Lyra, D. K. E. de Carvalho", venue: "Applied Mathematical Modelling", doi: "10.1016/j.apm.2019.01.033" },
    { year: 2018, title: "A higher-resolution flow-oriented scheme with an adaptive correction strategy for distorted meshes coupled with a robust MPFA-D method for the numerical simulation of two-phase flow in heterogeneous and anisotropic petroleum reservoirs", authors: "M. R. A. Souza, F. R. L. Contreras, P. R. M. Lyra, D. K. E. Carvalho", venue: "SPE Journal, 23(6), 2351–2375", doi: "10.2118/182677-PA" },
    { year: 2016, title: "A cell-centered multipoint flux approximation method with a diamond stencil coupled with a higher order finite volume method for the simulation of oil–water displacements in heterogeneous and anisotropic petroleum reservoirs", authors: "F. R. L. Contreras, P. R. M. Lyra, M. R. A. Souza, D. K. E. Carvalho", venue: "Computers & Fluids", doi: "10.1016/j.compfluid.2015.11.013" },
    { year: 2013, title: "On the accuracy of a nonlinear finite volume method for the solution of diffusion problems using different interpolations strategies", authors: "L. E. S. Queiroz, M. R. A. Souza, F. R. L. Contreras, P. R. M. Lyra, D. K. E. de Carvalho", venue: "International Journal for Numerical Methods in Fluids", doi: "10.1002/fld.3850" },
  ],
  // Congressos: slides ou artigo em files/, no campo file.
  talks: [
    { year: 2023, title: "A Multipoint Flux Approximation Method based on Harmonic Points to Simulate Highly Heterogeneous and Anisotropic Aquifers", venue: "CILAMCE 2023, Porto, Portugal", url: "https://publicacoes.softaliza.com.br/cilamce2023/article/download/4892/3982/624", file: "" },
    { year: 2017, title: "A Non-Orthodox MPFA Method Coupled to a High Order Modified Flow Oriented Scheme for the Simulation of Two-Phase Flows in Heterogeneous and Anisotropic Reservoirs", venue: "SPE conference paper 182677-MS", url: "https://doi.org/10.2118/182677-MS", file: "" },
  ],

  // ---------- Group (opcional) ----------
  // Com nomes aqui, aparece a seção Group e o item no menu. Exemplo:
  // { name: "Nome", role: "MSc student", topic: "Tema", photo: "images/nome.jpg", link: "" },
  people: [
  ],
};
