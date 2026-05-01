// const os = require('os');
// const ps = require('child_process').spawn;
// const { exec } = require('child_process');
import os from 'os';
// import ps from ('child_process').spawn;
import { exec, spawn } from 'child_process';

const ollamaExecutable = 'ollama.exe';

const monitorOllamaProcess = () => {
  exec(`tasklist /FI "IMAGENAME eq ${ollamaExecutable}" /FO JSON`, (error, stdout, stderr) => {
    if (error) {
      console.error(`Error executing tasklist: ${error}`);
      return;
    }

    try {
      const json = JSON.parse(stdout);
      if (json.length === 0) {
        console.log('No ollama.exe processes found.');
        return;
      }

      const ollamaProcesses = json.filter(process => process.IMAGENAME === ollamaExecutable);

      const highMemoryOllamaProcess = ollamaProcesses.find(process => {
        const memoryUsageBytes = parseFloat(process.MEMUSAGE);
        return memoryUsageBytes > 100000;
      });

      if (highMemoryOllamaProcess) {
        const pid = highMemoryOllamaProcess.PID;
        console.log(`High memory ollama process found with PID: ${pid}`);

        // Set priority to 'below normal'
        exec(`taskkill /PID ${pid} /DETACH /F /Priority belownormal`, (error, stdout, stderr) => {
          if (error) {
            console.error(`Error setting priority: ${error}`);
            // Attempt reset
            exec(`taskkill /PID ${pid} /DETACH /F /Priority belownormal`, (error2, stdout2, stderr2) => {
              if(error2) {
                console.error(`Error resetting priority: ${error2}`);
              }
            });
            return;
          }
          console.log(`Priority set to 'below normal' for PID: ${pid}`);
        });

      } else {
        console.log('No ollama.exe process using over 100,000K memory found.');
      }
    } catch (parseError) {
      console.error(`Error parsing JSON: ${parseError}`);
    }
  });
};


// Initial monitoring and then ongoing monitoring
monitorOllamaProcess();

// Schedule monitoring every 5 seconds (adjust as needed)
setInterval(monitorOllamaProcess, 5000);
