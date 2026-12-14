# BADM 590 Project

## Project Overview
This is the final project for the BADM 590 course in the Fall 2026 Semester. Yiheng Gu, Jaiden Le, and I completed it. It investigates employee attrition to help HR and managers prioritize retention efforts and schedule improvements. Using a synthetic dataset of 1500 employees built around realistic workplace correlations and latent factors (engagement/satisfaction, compensation/seniority, and tenure/stability) while excluding protected demographic attributes from modeling, the analysis combines statistical inference, dimensionality reduction, and machine learning algorithms with practical staffing recommendations.

The stakeholders are the company's managers and human resources team. For them, employee wellness matters.

## Key Analytical Findings and Core Algorithms
1. Baseline Attrition and Workforce Profile
- Overall Attrition: 497 of 1500 employees left (33.1%, 95% confidence interval: 30.8%–35.5%), creating open shifts that often force managers to rely on remaining staff and compound workload pressure.
- Monthly Income: Roughly symmetric (skewness 0.1), with a mean of $6980, median of $6963, and interquartile range of $5173 to $8681, showing that average pay alone does not clearly distinguish who is most at risk of leaving.

2. Overtime, Conditional Probability and Bayesian Updating
- Overtime Disparity: 53.2% (260 of 489) of overtime employees left compared to 23.4% (237 of 1011) of non-overtime employees—roughly a 30-percentage-point gap.
- Satisfaction and Choice: Among overtime workers reporting job satisfaction of 2 or lower, attrition climbed to 70.1%, underscoring the difference between voluntary extra shifts and feeling trapped in repeated last-minute coverage.
- Bayes' Rule Updating: Starting from the 33.1% baseline prior, 54.6% of employees with a low survey rating left.

3. Principal Component Analysis (PCA) and Dimensionality Reduction
- Eigenvalue Decomposition and Variance Capture: Applied PCA to standardized workforce features via the covariance matrix to compress correlated predictors into orthogonal principal components, using variance-explained thresholds and loadings to interpret underlying workplace dimensions (such as engagement, compensation/seniority, and tenure).
- Principal Component Regression and Visualization: Used top principal components for low-dimensional visualization and as inputs to downstream predictive models to reduce multicollinearity across overlapping HR metrics.

4. Predictive Modeling, Optimization and Resampling Algorithms
- Logistic Regression from 1st Principles: Implemented binary classification using the sigmoid function, binary cross-entropy (log loss), and iterative gradient descent optimization to estimate attrition probabilities.
- Statistical Inference and Resampling: Used bootstrap resampling and analytical confidence intervals to quantify uncertainty around attrition rates and model estimates, alongside hypothesis testing for group comparisons.
- Held-out Test Evaluation and Error Trade-offs: On the test set, the model identified 80 of 124 actual leavers while missing 44 and flagging 34 employees who stayed—demonstrating why model predictions should guide proactive support rather than act as a strict gatekeeper for resources.

## Actionable HR and Management Recommendations
1. Target Observable Scheduling Strain and Gather Context: Audit rosters for repeated last-minute shift coverage and overtime, hold private check-ins to pinpoint whether workload, short notice, or lack of schedule control drives dissatisfaction, and keep voluntary support open to all employees—including those missed by the model.
2. Validate Changes With a Controlled Pilot: Start with 1 team and 1 recurring shift, publish schedules earlier, align overlap shifts with peak demand, run a 1-quarter pilot against a comparable baseline team while tracking overtime, coverage, and departures weekly, and review results before scaling.

## More Information
Course Information: https://courses.illinois.edu/schedule/2026/fall/BADM/590

Repository and Materials: https://github.com/DavidGetongZhang/Portfolio-Website-with-a-Coding-Agent/tree/main/school%20projects/BADM%20590
