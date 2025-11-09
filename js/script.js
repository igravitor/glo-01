const contents = document.querySelectorAll(".program-line__content");

function removeAllActive() {
	contents.forEach((el) => {
		const descrAll = el.querySelector(".program-line__descr");
		descrAll.classList.remove("active");
	});
}

contents.forEach((elem) => {
  const title = elem.querySelector(".program-line__title");
  const descr = elem.querySelector(".program-line__descr");

	title.addEventListener("click", () => {
		// descr.classList.toggle("active");

		if (descr.classList.contains("active")) {
			removeAllActive();
		} else {
			removeAllActive();
			descr.classList.add("active");
		}

  });

});
