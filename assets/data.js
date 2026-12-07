/* =====================================================================
   LAB CONTENT FILE — edit this file to update the website.
   ---------------------------------------------------------------------
   People, publications, projects and news on every page are generated
   from the lists below. You do not need to touch any HTML to add a
   paper, a new member or a news item.

   Rules of thumb
   • Keep each entry inside { ... } and separate entries with a comma.
   • Text goes inside "double quotes". Leave a field as "" if unknown.
   • Only add information that has been verified by the lab.
   • Save, commit and push; GitHub Pages republishes in a few minutes.
   ===================================================================== */

window.LAB = {

  /* ---------- Institutional details ---------- */
  site: {
    // Path to the OFFICIAL IIT (ISM) Dhanbad logo once approved, e.g.
    // "assets/img/brand/iitism-logo.png". Leave "" to show the text wordmark.
    logo: "",
    email: "",            // official lab email, e.g. "hmlab@iitism.ac.in"
    phone: "",
    room: "",             // building and room, e.g. "Room 210, Metallurgy Building"
    department: "Department of Fuel, Minerals and Metallurgical Engineering",
    institute: "Indian Institute of Technology (Indian School of Mines), Dhanbad",
    address: "Dhanbad, Jharkhand 826004, India"
  },

  /* ---------- People ----------
     group: "pi" | "scholars" | "associates" | "collaborators" | "team"
     photo: path to a square photo, e.g. "assets/img/people/souvik-mitra.jpg"
     links: any of scholar, orcid, linkedin, researchgate, vidwan, email, web
     profile: optional detailed section (bio, education, positions, roles, awards,
              courses, publications) shown on the People page, as for the supervisor       */
  people: [
    // Faculty supervisor. Source: official IIT (ISM) faculty page
    // https://www.iitism.ac.in/faculty-details?faculty=Aarti and Vidwan/IRINS profile 308358.
    { group:"pi", name:"Dr. Aarti Kumari", role:"Assistant Professor and Research Supervisor",
      interests:"Non-ferrous metal extraction, hydrometallurgy, waste processing and recycling, rare earth extraction, NdFeB magnet processing, metal separation and purification",
      photo:"https://www.iitism.ac.in/storage/FacultyDetails/IMG_173892830667a5f0b249d18.jpg",
      links:{ email:"aarti@iitism.ac.in", web:"https://www.iitism.ac.in/faculty-details?faculty=Aarti", vidwan:"https://iitism.irins.org/profile/308358" },
      profile:{
        bio:"Dr. Aarti Kumari is an Assistant Professor in the Department of Fuel, Minerals and Metallurgical Engineering at IIT (ISM) Dhanbad, where she has served since March 2022, and supervises the research scholars of the laboratory. Before joining IIT (ISM) she was a Scientist at CSIR–National Metallurgical Laboratory, Jamshedpur (2015–2022). She has more than 12 years of research experience in hydrometallurgy, rare earth extraction and non-ferrous metal processing, with a particular focus on recovering rare earths and other critical metals from spent NdFeB permanent magnets and other secondary resources.",
        education:[ "PhD, Academy of Scientific and Innovative Research (AcSIR), 2021" ],
        positions:[
          "Assistant Professor, Department of Fuel, Minerals and Metallurgical Engineering, IIT (ISM) Dhanbad (March 2022 to present)",
          "Scientist, CSIR–National Metallurgical Laboratory (September 2015 to March 2022)"
        ],
        roles:[
          "DUGC Convener, Department of Fuel, Minerals and Metallurgical Engineering",
          "Member of DAC, DPGC, DPAC and DFSC, IIT (ISM) Dhanbad",
          "Warden, girls' hostel"
        ],
        awards:[
          "IEI Young Engineers Award 2023–24, Metallurgical and Materials Engineering, The Institution of Engineers (India), 2024",
          "Best Oral Presentation Award (Electronic Waste), MetWaste-2023, IIT (BHU) Varanasi, 2023",
          "AWSAR Award, Department of Science and Technology, Government of India, 2019",
          "First prize for paper presentation, 32nd National Convention of Metallurgical and Materials Engineers, 2019",
          "First prize for paper presentation, Microsymposium on Recent Developments in Mineral Processing and Mechanical Activation of Solids, 2019",
          "Best Poster Presentation Award, National Conference on Critical and Strategic Materials for Advanced Technologies, Munnar, 2017"
        ],
        courses:[
          "Extractive Metallurgy (FMC 302)", "Unit Operations in Extractive Metallurgy (FMC 504)", "Non-Ferrous Extractive Metallurgy (FMD 463)",
          "Process Metallurgy (NFMC-503)", "Extractive, Process and Non-Ferrous Extractive Metallurgy Laboratories", "Fine Particle Processing Laboratory (FMC 253)"
        ],
        publications:[
          { year:2025, title:"Lipophilic EDTA-based ligands in different diluents for the extraction of rare earths: Preliminary results with Nd(III), Dy(III) and Pr(III) in chloride and nitrate media", authors:"T. Sukhbaatar, R. Piton, F. Giusti, G. Arrachart, M. Duvail, A. Kumari, S. Daware, S. Gupta, S. Goverapet, S. K. Sahu, B. Rai, S. Pellet-Rostaing", venue:"Hydrometallurgy", volume:"231", pages:"106415", doi:"10.1016/j.hydromet.2024.106415" },
          { year:2024, title:"Extraction of metal values from iron-rich mine tailings via chloridized roasting and water leaching", authors:"S. Pramanik, A. Kumari, S. K. Sahu, B. Munshi", venue:"Waste Management Bulletin", volume:"2", pages:"113–121", doi:"10.1016/j.wmb.2024.04.003" },
          { year:2023, title:"A comprehensive review on recycling of critical raw materials from spent neodymium iron boron (NdFeB) magnet", authors:"A. Kumari, S. K. Sahu", venue:"Separation and Purification Technology", volume:"317", pages:"123527", doi:"10.1016/j.seppur.2023.123527" },
          { year:2023, title:"Valorization of phosphor powder of waste fluorescent tubes with an emphasis on the recovery of terbium oxide (Tb4O7)", authors:"S. Pramanik, A. Kumari, M. K. Sinha, B. Munshi, S. K. Sahu", venue:"Separation and Purification Technology", volume:"322", pages:"124332", doi:"10.1016/j.seppur.2023.124332" },
          { year:2021, title:"Electrochemical treatment of spent NdFeB magnet in organic acid for recovery of rare earths and other metal values", authors:"A. Kumari, Dipali, N. S. Randhawa, S. K. Sahu", venue:"Journal of Cleaner Production", volume:"309", pages:"127393", doi:"10.1016/j.jclepro.2021.127393" },
          { year:2021, title:"Energy efficient process for recovery of rare earths from spent NdFeB magnet by chlorination roasting and water leaching", authors:"A. Kumari, R. Raj, N. S. Randhawa, S. K. Sahu", venue:"Hydrometallurgy", volume:"201", pages:"105581", doi:"10.1016/j.hydromet.2021.105581" },
          { year:2019, title:"Solvent extraction and separation of Nd, Pr and Dy from leach liquor of waste NdFeB magnet using the nitrate form of Mextral® 336At in the presence of aquo-complexing agent EDTA", authors:"A. Kumari, K. K. Sahu, S. K. Sahu", venue:"Metals", volume:"9", pages:"269", doi:"10.3390/met9020269" },
          { year:2018, title:"Recovery of rare earths from spent NdFeB magnets of wind turbine: Leaching and kinetic aspects", authors:"A. Kumari, M. K. Sinha, S. Pramanik, S. K. Sahu", venue:"Waste Management", volume:"75", pages:"486–498", doi:"10.1016/j.wasman.2018.01.033" },
          { year:2017, title:"Recovery of value added products of Sm and Co from waste SmCo magnet by hydrometallurgical route", authors:"M. K. Sinha, S. Pramanik, A. Kumari, S. K. Sahu, L. B. Prasad, M. K. Jha, K. Yoo, B. D. Pandey", venue:"Separation and Purification Technology", volume:"179", pages:"1–12", doi:"10.1016/j.seppur.2017.01.056" },
          { year:2016, title:"Solvent extraction and separation of trivalent lanthanides using Cyphos IL 104, a novel phosphonium ionic liquid as extractant", authors:"A. Kumari, M. K. Sinha, S. K. Sahu, B. D. Pandey", venue:"Solvent Extraction and Ion Exchange", volume:"34", pages:"469–484", doi:"10.1080/07366299.2016.1207459" },
          { year:2016, title:"Investigation of a novel ionic liquid, Cyphos IL 104 for the solvent extraction of mineral acids", authors:"A. Kumari, M. K. Sinha, S. K. Sahu, B. D. Pandey", venue:"Hydrometallurgy", volume:"165", pages:"159–165", doi:"10.1016/j.hydromet.2015.09.016" }
        ]
      }
    },

    { group:"team", name:"Suprabha Palatsingh", role:"", interests:"", photo:"", links:{} },
    { group:"team", name:"Kuheli Chakrabarty",  role:"", interests:"", photo:"", links:{} },
    { group:"team", name:"Apoorva Vaishya",     role:"", interests:"", photo:"", links:{} },
    { group:"team", name:"Rahul Ranjan",        role:"", interests:"", photo:"", links:{} },
    { group:"team", name:"Debashish Majhi",     role:"", interests:"", photo:"", links:{} },
    { group:"team", name:"Souvik Mitra", role:"PhD Research Scholar",
      interests:"NdFeB permanent magnet recycling, rare earth element recovery, machine learning for hydrometallurgical process modelling",
      photo:"", links:{} }
  ],

  /* ---------- Publications ----------
     Newest first is not required; the site sorts by year.
     type: "journal" | "conference" | "chapter" | "review"
     Example (delete the // to use):
     { year:2026, title:"", authors:"A. Author, B. Author", venue:"Journal name", volume:"", pages:"", doi:"10.xxxx/xxxxx", url:"", type:"journal" }, */
  publications: [
  ],

  /* ---------- Research projects ----------
     { title:"", funder:"", investigators:"", duration:"2026–2029", status:"Ongoing", summary:"" }, */
  projects: [
  ],

  /* ---------- News & updates ----------
     date in YYYY-MM-DD format.
     { date:"2026-12-01", title:"", text:"", link:"" }, */
  news: [
    { date:"2024-09-09", title:"Dr. Aarti Kumari presents at the First International Conference on Circular Hydrometallurgy (ICHS 2024)",
      text:"Dr. Aarti Kumari presented her research on hydrometallurgy at ICHS 2024, held in Mechelen, Belgium, on 9–11 September 2024.", link:"" }
  ]
};
