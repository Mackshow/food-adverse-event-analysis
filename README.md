
# Food Event Data Analysis

## Project Overview

In this project, we analyzed a dataset related to food events. Our goal was to uncover interesting patterns and trends in the data, and to gain insights that could be useful for health and fitness professionals, medical professionals, and other stakeholders in the food and supplement industry. We created a database using SQLite, combined JavaScript and HTML to make an interactive chart, and also created a presentation using PowerPoint.

## Team Members

- Michael Moore
- Lara Berry
- Anthony Hembree
- Daniel Morgan
- Alexander 
- Antione Reed
  
## Data Source

The dataset for this project was obtained from "https://open.fda.gov/data/downloads/". It contains information about various food events, including the type of food, industry code, consumer age, consumer gender, negative reactions, and overall outcomes from the consumed food and other relevant details.

## Tools Used

- **Python**: We used Python for data cleaning, data manipulation, and data analysis.
- **Pandas**: This library was used for data manipulation and analysis.
- **HighChart**: This library was used for data visualization.
- **Flask**: We used Flask to create a web application for displaying our results.
- **SQLite**: We used SQLite to create a database for storing our data.
- **PowerPoint**: We used PowerPoint to create a presentation of our findings.
- **Bing Copilot(ChatGPT-4)**: We used this as a resource for code debugging and general information. 

## Analysis

In our analysis, we focused on exploring the data without the use of machine learning techniques. We categorized reactions based on year, age, and gender. This was achieved by creating a Flask application that allowed for interactive exploration of the data. 

Users could select different categories from a dropdown box, and the application would display the corresponding data. This approach allowed us to uncover interesting patterns and trends in the data, providing valuable insights for various industries. 

## Findings

Our findings were then presented using an interactive chart, which made it easy for users to understand and interpret the results. This project demonstrated the power of data exploration and visualization in extracting meaningful information from a dataset.

## Future Work

In the future, we plan to expand our analysis to include additional variables, such as the specific date of the event and the food categories for more insight on foods and brands that tend to result in negative reactions and outcomes. We also plan to improve our app by including a predictive model by leveraging hyperparameters and machine learning techniques.

## References

- [FDA Official Website]
- [Pandas Documentation]
- [Python Documentation]
- [Highchart Documentation]
- [ChatGPT Documentation]
- [PowerPoint Documentation]
- [SQLite Documentation]
- [Flask Documentation]

List of sources 
: https://pandas.pydata.org/pandas-docs/stable/reference/api/pandas.json_normalize.html 
: https://github.com/DataSteph/Opioid-Analysis-/tree/144fbf28c2bab32eaa55e615d96306b1328cadd5/FDAApi.md
: https//stackoverflow.com/questions/21104592/json-to-pandas-dataframe
: https://www.datasciencelearner.com/python-exceptions/importerror/importerror-cannot-import-name-json-normalize-from-pandas/
: https://min-api.cryptocompare.com/data/histoday?fsym=


## Dashboard preview

Local preview of the updated year and age filters and the distinct report counts. These counts describe submitted reports, not product risk or causation. The screenshot illustrates the interface rather than the final chart values.

<img width="1280" height="2325" alt="FDA-dashboard-after" src="https://github.com/user-attachments/assets/5b0ccfde-5c4b-4858-9ead-9f22c2ff733c" />
