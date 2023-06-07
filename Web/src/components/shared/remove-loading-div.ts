export const removeLoadingDiv = (isHomepageLoading: boolean) => {
	if (window.location.pathname === '/' && !isHomepageLoading) {
		return;
	}

	const startedLoadingTime = new Date(localStorage.getItem('currentTime'));
	const currentTime = new Date();
	const secondsPassed = currentTime.getTime() - startedLoadingTime.getTime();

	if (secondsPassed < 2200) {
		setTimeout(() => {
			changeStyles();
		}, 2200 - secondsPassed);
	} else {
		changeStyles();
	}
};

const changeStyles = () => {
	const spinnerDiv = document.getElementById('spinner');
	const rootDiv = document.getElementById('root');

	spinnerDiv.style.opacity = '0';
	spinnerDiv.style.height = '0';
	rootDiv.style.opacity = '1';
	rootDiv.style.height = 'auto';
	rootDiv.style.display = 'block';
};
