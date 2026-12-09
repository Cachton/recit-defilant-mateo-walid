const chapters = [
  { id: "ch01", numero: "01" },
  { id: "ch02", numero: "02" },
  { id: "ch03", numero: "03" },
  { id: "ch04", numero: "04" },
  { id: "ch05", numero: "05" },
  { id: "ch06", numero: "06" },
  { id: "ch07", numero: "07" },
  { id: "ch08", numero: "08" }
];

const navigation = Vue.createApp({
  data() {
    return {
      chapters: chapters,
      activeIndex: 0 // index du chapitre actif qui veut dire les chapitres actuellement visibles à l'écran
    };
  }
}).mount("#navigation"); // travaille dans la classe #navigation au html.

const sections = document.querySelectorAll(".chapitre");

const observer = new IntersectionObserver(entries => { // observe les sections pour détecter laquelle est visible à l'écran
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navigation.activeIndex = chapters.findIndex( // Trouve l'index du chapitre visible et met à jour le bouton actif.
        chapter => chapter.id === entry.target.id
      );
    }
  });
}, {
  rootMargin: "-45% 0px -45% 0px" //permet de déclencher l'observation lorsque la section est au centre de l'écran entre ces marges.
});

sections.forEach(section => observer.observe(section));
