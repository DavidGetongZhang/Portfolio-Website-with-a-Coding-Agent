# Website Project - College-Town Home Sales

## What this site is for

This site is for anyone who wants to buy a house in these 18 college town areas: 
1. Ann Arbor, Michigan: University of Michigan
2. Athens, Georgia: University of Georgia
3. Carrboro, North Carolina — University of North Carolina at Chapel Hill
4. Champaign, Illinois: University of Illinois Urbana-Champaign
5. Chapel Hill, North Carolina: University of North Carolina at Chapel Hill
6. Charlottesville, Virginia: University of Virginia
7. Davis, California: University of California, Davis
8. Gainesville, Florida: University of Florida
9. Iowa City, Iowa: University of Iowa
10. Lafayette, Indiana: Purdue University
11. Madison, Wisconsin: University of Wisconsin-Madison
12. Middleton, Wisconsin: University of Wisconsin-Madison
13. Newberry, Florida: University of Florida
14. Pittsboro, North Carolina: University of North Carolina at Chapel Hill
15. Savoy, Illinois: University of Illinois Urbana-Champaign
16. State College, Pennsylvania: Pennsylvania State University
17. Urbana, Illinois: University of Illinois Urbana-Champaign
18. West Lafayette, Indiana: Purdue University

If you are looking for regions with affordable housing prices or the best combination of affordability and proximity to a university, then this is the place for you! Feel free to explore the things you need!

## Live site

[https://your-username.github.io/your-repo-name/](https://davidgetongzhang.github.io/UIUC_housing/)

## Data notes

### Data Cleaning and Definitions
Rows Left Out and Data Quality Issues
The dataset contains 35,442 completed sales across 18 cities. The following issues affect the analysis:
1. Missing dates: Rows without valid listing or contract dates are excluded from Days on Market calculations. Missing dates are not random, so these results may not represent every sale.
2. Duplicate addresses: Repeated addresses are retained because they may represent different condo or apartment units. Each sale is treated as a separate observation.
3. Unrealistic sale prices: Standard price-based analyses use sales between $10,000 and $5,000,000, inclusive. Some questions explicitly use all rows instead.
4. Unreliable property types: The home_type field is not used because many condos are incorrectly labeled as single-family homes.
5. Implausible property values: Some records contain zero square footage, unusually large lots, 60 bathrooms, or an extreme property tax amount. Q6 uses additional tax filters to exclude unreliable values.

Other original dataset exclusions include active listings, withheld addresses, duplicate source records, and cities with fewer than 90 sales.
Figure Definitions
- Q1: Median sale price by city, using valid prices.
- Q2: Mean, median, and percentage gap using all rows. Gap = (mean − median) / median × 100%.
- Q3: City rankings by mean sale price, using all rows and valid-price rows separately.
- Q4: Percentage change in median sale price from 2024 to 2025 by campus area.
- Q5: Median Days on Market, calculated as contract date minus listing date.
- Q6: Total qualifying annual property taxes divided by total qualifying sale prices × 100%. Tax must be greater than zero and less than 10% of sale price.
- Q7: Median sale price and number of sales for the selected exact bedroom count, by city.
- Q8: Median Days on Market and number of sales within the selected price range.
- Q9: Monthly sales count by selected city and year, using all rows with a valid sale date.
- Q10: Median straight-line distance to campus among sales meeting the selected budget, bedroom, distance, and property-feature conditions.
All price filters are inclusive unless otherwise specified. Missing values are excluded from calculations requiring those fields.

## Tools I used

GitHub Copilot Pro (for more information: https://github.com/features/copilot)

## Citation

College-town home sales dataset, version 1.0 (2026). University of Illinois-Deloitte Foundation Center for Business Emerging Technologies. Data collected March 2026.

## More Information

Repository: https://github.com/DavidGetongZhang/UIUC_housing

Website: https://davidgetongzhang.github.io/UIUC_housing/?q7Bedrooms=3&q8MinPrice=10000&q8MaxPrice=5000000&q9City=Gainesville%7CFL&q9Year=2025&q10Campus=University+of+Wisconsin-Madison&q10Budget=5000000&q10Bedrooms=0&q10DistanceMin=0&q10DistanceMax=15.1&compareCityA=Ann+Arbor%7CMI&compareCityB=Athens%7CGA&q10Garage=any&q10Basement=any&q10Fireplace=any
