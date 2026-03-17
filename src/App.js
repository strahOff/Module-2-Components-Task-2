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

// {/* Выводите <li> с помощью массива steps и метода map(), подставляя в разметку нужные значения и классы */}
// 						<li className={styles['steps-item'] + ' ' + styles.done}>
// 							{/* Для того, чтобы вычислить необходимый класс используйте активный индекс, текущий индекс, а также тернарные операторы */}
// 							<button className={styles['steps-item-button']}>1</button>
// 							{/* При клике на кнопку установка выбранного шага в качестве активного */}
// 							Шаг 1
// 						</li>
// 						<li className={styles['steps-item'] + ' ' + styles.done}>
// 							<button className={styles['steps-item-button']}>2</button>
// 							Шаг 2
// 						</li>
// 						<li
// 							className={
// 								styles['steps-item'] +
// 								' ' +
// 								styles.done +
// 								' ' +
// 								styles.active
// 							}
// 						>
// 							<button className={styles['steps-item-button']}>3</button>
// 							Шаг 3
// 						</li>
// 						<li className={styles['steps-item']}>
// 							<button className={styles['steps-item-button']}>4</button>
// 							Шаг 4
// 						</li>
