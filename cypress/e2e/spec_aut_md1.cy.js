import { HomePage } from "../pageObjects/homePage"

describe('MD1 Tests', () => {

  beforeEach(() => {
    HomePage.visit();
  });

  it ("Grid test", () => {
    //Click on the grid button
    HomePage.gridButton.click();
    //Click - “Two”, “Four”, “Six”, “Eight”
    HomePage.numberButton.contains("Two").click();
    HomePage.numberButton.contains("Four").click();
    HomePage.numberButton.contains("Six").click();
    HomePage.numberButton.contains("Eight").click();
    //Validate that “Two”, “Four”, “Six”, “Eight” are highlighted
    HomePage.numberButton.contains("Eight").should('have.class', 'active');
    //Validate that “One”, “Three”, “Five”, “Seven”, “Nine” are not highlighted
    HomePage.numberButton.contains("One").should('not.have.class', 'active');
    HomePage.numberButton.contains("Three").should('not.have.class', 'active');
    HomePage.numberButton.contains("Five").should('not.have.class', 'active');
    HomePage.numberButton.contains("Seven").should('not.have.class', 'active');
    HomePage.numberButton.contains("Nine").should('not.have.class', 'active');
  });
})