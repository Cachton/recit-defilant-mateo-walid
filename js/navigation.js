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
      activeIndex: 0
    };
  }
}).mount("#navigation");

const sections = document.querySelectorAll(".chapitre");

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navigation.activeIndex = chapters.findIndex(
        chapter => chapter.id === entry.target.id
      );
    }
  });
}, {
  rootMargin: "-45% 0px -45% 0px"
});

sections.forEach(section => observer.observe(section));
