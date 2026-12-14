# STAT 207 Project

## Overview

This is the team's final project of the course STAT 207 in the Fall 2025 semester. Licca Lu, Litzy Melchor, and I completed it. The team analyzed applicant data from the University of Pennsylvania's Wharton MBA program (MBA.csv, with 692 complete rows after dropping missing values). Using a 7:3 train-test split (random_state = 123, yielding 484 training rows), the team investigated how academic and demographic factors relate to GMAT scores and admission outcomes (Admit = 1 vs. Waitlist = 0)

The major stakeholders of this project are the prospective applicants for the MBA program of the University of Pennsylvania, and they would like to know what they should do so that they can be admitted by this program.

## Algorithms and Findings

1. Linear Regression (Predicting GMAT Score)
- Model & Fit: Using OLS on the training set (gmat ~ gpa + work_exp + gender + major), the model explained 30.1% of GMAT variance ($R^2 = 0.301$, adjusted $R^2 = 0.294$) and achieved a test-set RMSE of ~34.50 points, indicating moderate but imprecise predictive power.
- GPA & Inference: GPA had a positive, statistically significant relationship with GMAT scores (~151.84 points per 1.0 GPA increase, controlling for other variables), with a 95% confidence interval of [126.829, 176.842].
- Condition Checks: Residual diagnostics (QQ plot and residuals vs. predicted plot) indicated non-normal residuals while suggesting roughly equal variance across fitted values, limiting the validity of inference.

2. Logistic Regression & Classifier (Predicting Admission Status)
- Model & Fit: Fitting a logit model (y ~ major + gpa + gmat + race) on the training data yielded a pseudo-$R^2$ of 0.052 and an AUC of ~0.6423, pointing to weak overall explanatory and discriminative performance.
- Directional Patterns: Higher GPA and GMAT scores—as well as Business majors and the Other race category—trended toward higher admission odds in the reported summary, though individual predictor p-values varied.
- Classifier Metrics (Threshold = 0.8): Evaluated on the dataset (n = 692), the classifier reached ~86.13% accuracy and ~94.21% sensitivity, but only ~14.29% specificity and an ~85.71% false positive rate (60 waitlisted applicants predicted as admitted), making it unreliable for identifying waitlisted candidates. In this scenario, the false positive rate should be actually minimized since if the applicant believes he/she will be admitted, he/she might reject other offers (from other graduate programs or full-time jobs); yet, if he/she is actually waitlisted in the end, this applicant might lose all opportunities in the end, which is bad for him/her.

##Limitations

The data is imbalanced: there are far more admitted observations than waitlisted observations. They have many categorical levels that create sparse subgroups and potential linearity violations, and lack qualitative or contextual factors—such as essays, interviews, recommendation letters, and time since graduation—that play major roles in real MBA admissions. For future work, we suggest incorporating richer applicant data, examining qualitative components and interaction effects (such as race interacting with GPA or GMAT), and testing more robust models.

## More Information

Course Information: https://courses.illinois.edu/schedule/2025/fall/STAT/207

Data Source: https://www.kaggle.com/datasets/taweilo/mba-admission-dataset

Repository and Materials: https://github.com/DavidGetongZhang/Portfolio-Website-with-a-Coding-Agent/tree/main/school%20projects/STAT%20207
