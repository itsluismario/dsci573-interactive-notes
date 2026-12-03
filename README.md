# DSCI 573 interactive notes

Interactive study notes for UBC MDS DSCI 573 (Feature and Model Selection), with step-by-step simulators and war analogies.

## Lectures

| Lecture | Topic | Simulators |
|---|---|---|
| [L1](lecture1/index.html) | Classification metrics | Accuracy trap, metric picker on the confusion matrix, macro vs weighted, threshold strip, AP rectangles, FPR flood, leak-free workflow |
| [L2](lecture2/index.html) | Regression metrics | Metric calculator, MAE vs RMSE, MAPE, Ridge alpha table, scorer signs, log target |
| [L3](lecture3/index.html) | Feature engineering | Polynomial degree, XOR interaction, category cross, binning, n-grams |
| [L4](lecture4/index.html) | Feature importances and selection | Coefficient interpreter, search cost, six selection methods step by step, relevance puzzle |
| [L5](lecture5/index.html) | Regularization | Ridge on polynomials, L0/L1/L2 tie-breaks, class runs, regularization path, L0 by hand |
| [L6](lecture6/index.html) | Ensembles | War council, bootstrap, max_features, forest prediction, number of trees, voting, stacking |

## Run it

No build step. Open `index.html` in a browser, or turn on GitHub Pages (Settings → Pages → Deploy from branch → `main` / root). Fonts load from Google Fonts.

## Structure

```
index.html            home page
assets/style.css      shared styles
assets/common.js      shared helpers (lecture links, quiz, table labels)
lectureN/index.html   one page per lecture
```

## Notes

- Numbers labelled "class" come from the DSCI 573 lecture notes. Toy examples are marked as toy.
- These are personal study notes, not official course material.
