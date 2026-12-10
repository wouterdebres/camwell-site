const path = {"#support":"/support/","#privacy":"/privacy/"}[location.hash];
if(path) location.replace(path);
