import styles from './app.module.css';
import data from './data.json';
import { useState } from 'react';

export const App = () => {
	const [activeIndex, setActiveIndex] = useState(2);
	const [steps, setSteps] = useState([...Array(data.length).keys()]);

	const onClickPreviousStepButton = () => {
		setActiveIndex(activeIndex - 1);
	};

	const onClickNextStepButton = () => {
		setActiveIndex(activeIndex + 1);
	};

	const onClickToGoToFirstStep = () => {
		setActiveIndex(0);
	};

	const onClickStepButton = (even) => {
		setActiveIndex(Number(even.target.value - 1));
		console.log(Number(even.target.value));
	};
	// И 2 переменных-флага — находимся ли мы на первом шаге, и находимся ли на последнем
	const isFirstStep = activeIndex === 0 ? true : false;
	const isEndStep = activeIndex === data.length - 1 ? true : false;

	return (
		<div className={styles.container}>
			<div className={styles.card}>
				<h1>Инструкция по готовке пельменей</h1>
				<div className={styles.steps}>
					<div className={styles['steps-content']}>
						{data[activeIndex].content}
					</div>
					<ul className={styles['steps-list']}>
						{steps.map((step) => {
							return (
								<li
									className={
										step <= activeIndex
											? styles['steps-item'] + ' ' + styles.done
											: styles['steps-item']
									}
									key={data[step].id}
								>
									<button
										className={styles['steps-item-button']}
										onClick={onClickStepButton}
										value={Number(data[step].id)}
									>
										{Number(data[step].id)}
									</button>
									{data[step].title}
								</li>
							);
						})}
					</ul>
					<div className={styles['buttons-container']}>
						<button
							className={styles.button}
							onClick={onClickPreviousStepButton}
							disabled={isFirstStep ? true : false}
						>
							Назад
						</button>
						{isEndStep ? (
							<button
								className={styles.button}
								onClick={onClickToGoToFirstStep}
							>
								Начать сначала
							</button>
						) : (
							<button
								className={styles.button}
								onClick={onClickNextStepButton}
							>
								Далее
							</button>
						)}
					</div>
				</div>
			</div>
		</div>
	);
};
