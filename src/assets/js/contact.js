document.addEventListener("DOMContentLoaded", function () {
	// Get utm params
	function getUTMParams() {
		const urlSearchParams = new URLSearchParams(window.location.search);
		const utmParams = {};

		const utmKeys = [
			"utm_source",
			"utm_medium",
			"utm_campaign",
			"utm_term",
			"utm_content",
			"gclid",
			"fbclid",
		];

		utmKeys.forEach((key) => {
			if (urlSearchParams.has(key)) {
				utmParams[key] = urlSearchParams.get(key);
			}
		});

		return utmParams;
	}

	const utmParams = getUTMParams();
	// console.log(utm);

	// Contact form
	const defaultForm = document.querySelector("#form");

	if (defaultForm) {
		const nombre = defaultForm.querySelector("#nombre");
		const apellidos = defaultForm.querySelector("#apellidos");
		const email = defaultForm.querySelector("#email");
		const tel = defaultForm.querySelector("#tel");
		const submit = defaultForm.querySelector("#submit");
		const aviso = defaultForm.querySelector("#aviso");
		const url = defaultForm.querySelector("#url");
		const utm = defaultForm.querySelector("#utm");

		url.value = window.location.href;
		utm.value = JSON.stringify(utmParams);

		aviso.addEventListener("change", function () {
			if (aviso.checked) {
				submit.disabled = false;
			} else {
				submit.disabled = true;
			}
		});

		defaultForm.addEventListener("submit", function (e) {
			if (
				nombre.value === "" ||
				nombre.value === null ||
				nombre.value === false ||
				nombre.value === undefined
			) {
				nombre.classList.add("is-invalid");
				e.preventDefault();
			} else {
				nombre.classList.remove("is-invalid");
			}

			if (
				apellidos.value === "" ||
				apellidos.value === null ||
				apellidos.value === false ||
				apellidos.value === undefined
			) {
				apellidos.classList.add("is-invalid");
				e.preventDefault();
			} else {
				apellidos.classList.remove("is-invalid");
			}

			if (
				tel.value === "" ||
				tel.value === null ||
				tel.value === false ||
				tel.value === undefined
			) {
				tel.classList.add("is-invalid");
				e.preventDefault();
			} else {
				tel.classList.remove("is-invalid");
			}

			if (
				email.value === "" ||
				email.value === null ||
				email.value === false ||
				email.value === undefined
			) {
				email.classList.add("is-invalid");
				e.preventDefault();
			} else {
				email.classList.remove("is-invalid");
			}
		});
	}
});
