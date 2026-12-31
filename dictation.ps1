$ErrorActionPreference = 'Stop'
[Console]::OutputEncoding = New-Object Text.UTF8Encoding($false)
try {
  Add-Type -AssemblyName System.Speech
  Add-Type -ReferencedAssemblies ([System.Speech.Recognition.SpeechRecognitionEngine].Assembly.Location) -TypeDefinition @'
using System;
using System.Linq;
using System.Threading;
using System.Speech.Recognition;

public static class Dictation {
  public static void Run(string file) {
    var info = SpeechRecognitionEngine.InstalledRecognizers()
      .FirstOrDefault(r => r.Culture.TwoLetterISOLanguageName == "de");
    if (info == null) throw new Exception("Bitte installiere die deutsche Spracherkennung in den Windows-Spracheinstellungen.");
    using (var engine = new SpeechRecognitionEngine(info))
    using (var done = new ManualResetEvent(false)) {
      engine.LoadGrammar(new DictationGrammar());
      engine.EndSilenceTimeout = TimeSpan.FromMilliseconds(350);
      engine.EndSilenceTimeoutAmbiguous = TimeSpan.FromMilliseconds(750);
      if (String.IsNullOrEmpty(file)) engine.SetInputToDefaultAudioDevice();
      else engine.SetInputToWaveFile(file);
      engine.AudioLevelUpdated += (s,e) => Console.WriteLine("level " + e.AudioLevel);
      engine.SpeechHypothesized += (s,e) => Console.WriteLine("partial " + e.Result.Text);
      engine.SpeechRecognized += (s,e) => {
        var result = e.Result;
        // Keep the entire phrase together. Dropping individual words can invert a request.
        bool uncertain = result.Confidence < (result.Words.Count == 1 ? .55f : .45f)
          || result.Words.Count(w => w.Confidence < .1f) * 3 > result.Words.Count;
        Console.WriteLine((uncertain ? "retry " : "text ") + result.Text);
      };
      engine.SpeechRecognitionRejected += (s,e) => Console.WriteLine("retry " + (e.Result == null ? "" : e.Result.Text));
      engine.RecognizeCompleted += (s,e) => {
        if (e.Error != null) Console.WriteLine("error " + e.Error.Message);
        done.Set();
      };
      engine.RecognizeAsync(RecognizeMode.Multiple);
      Console.WriteLine("ready ");
      if (String.IsNullOrEmpty(file)) {
        var reader = System.Threading.Tasks.Task.Run(() => Console.ReadLine());
        while (!done.WaitOne(50)) {
          if (!reader.IsCompleted) continue;
          engine.RecognizeAsyncStop();
          done.WaitOne(2000);
          break;
        }
      } else done.WaitOne(12000);
    }
  }
}
'@
  [Dictation]::Run($null)
} catch {
  [Console]::WriteLine('error ' + $_.Exception.GetBaseException().Message)
  exit 1
}
