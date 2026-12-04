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
     links: any of scholar, orcid, linkedin, researchgate, email, web       */
  people: [
    // Faculty / Principal Investigator — add once confirmed, for example:
    // { group:"pi", name:"", role:"Principal Investigator", interests:"", photo:"", links:{ email:"", scholar:"" } },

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
  ]
};
