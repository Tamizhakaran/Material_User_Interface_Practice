import './App.css';
//import RecipeReviewCard from './components/Card';
//import BasicGrid from './components/Gried';
// import AccordionExpandDefault from './components/Accordion';
// import BasicAlerts from './components/alert';
// import ResponsiveAppBar from './components/Appbar';
// import ComboBox from './components/Autocomplete';
// import CustomizedHook from './components/Multiple';
// import RowRadioButtonsGroup from './components/Radio';
// import IconCheckboxes from './components/saveicon';
// import InputFileUpload from './components/Upload';
   import Demo from './components/Demo';
   import Alert from './components/Alert';
   import Accordion from './components/Accordion';

function App() {
  return (
    <div className="App">
      {/* <BasicGrid/> */}
      {/* <ResponsiveAppBar/>
      <ComboBox/>
      <CustomizedHook/>
      <InputFileUpload/>
      <IconCheckboxes/>
      <RowRadioButtonsGroup/>
      <BasicAlerts/>
      <AccordionExpandDefault/> */}
      <Demo/>
      <Alert />
      <Accordion/>
    </div>
  );
}
export default App;
