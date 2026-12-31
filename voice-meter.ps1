$ErrorActionPreference = 'Stop'
# Read only the capture endpoint's peak. No audio stream or samples are opened.
Add-Type -TypeDefinition @'
using System;
using System.Runtime.InteropServices;
using System.Threading;

public static class VoiceMeter {
    [ComImport, Guid("BCDE0395-E52F-467C-8E3D-C4579291692E")]
    class Devices {}
    [ComImport, Guid("A95664D2-9614-4F35-A746-DE8DB63617E6"), InterfaceType(ComInterfaceType.InterfaceIsIUnknown)]
    interface Enumerator {
        void EnumAudioEndpoints();
        void GetDefaultAudioEndpoint(int flow, int role, out Device device);
    }
    [ComImport, Guid("D666063F-1587-4E43-81F1-B948E807363F"), InterfaceType(ComInterfaceType.InterfaceIsIUnknown)]
    interface Device {
        void Activate(ref Guid iid, int context, IntPtr args, [MarshalAs(UnmanagedType.IUnknown)] out object value);
    }
    [ComImport, Guid("C02216F6-8C67-4B5B-9D00-D008E73E0064"), InterfaceType(ComInterfaceType.InterfaceIsIUnknown)]
    interface PeakMeter { void GetPeakValue(out float peak); }
    [ComImport, Guid("77AA99A0-1BD6-484F-8BC7-2C654C9A9B6F"), InterfaceType(ComInterfaceType.InterfaceIsIUnknown)]
    interface Manager {
        void GetAudioSessionControl();
        void GetSimpleAudioVolume();
        void GetSessionEnumerator(out Sessions list);
    }
    [ComImport, Guid("E2F5BB11-0570-40CA-ACDD-3AA01277DEE8"), InterfaceType(ComInterfaceType.InterfaceIsIUnknown)]
    interface Sessions {
        void GetCount(out int count);
        void GetSession(int i, out Control control);
    }
    [ComImport, Guid("F4B1A599-7266-4319-A8CA-E70ACB11E8CD"), InterfaceType(ComInterfaceType.InterfaceIsIUnknown)]
    interface Control { void GetState(out int state); }

    static T Open<T>(Device device) {
        Guid id = typeof(T).GUID;
        object value;
        device.Activate(ref id, 23, IntPtr.Zero, out value);
        return (T)value;
    }
    static bool Capturing(Manager manager) {
        Sessions list;
        manager.GetSessionEnumerator(out list);
        try {
            int count;
            list.GetCount(out count);
            for (int i = 0; i < count; i++) {
                Control control;
                list.GetSession(i, out control);
                try {
                    int state;
                    control.GetState(out state);
                    if (state == 1) return true;
                } finally { Marshal.ReleaseComObject(control); }
            }
            return false;
        } finally { Marshal.ReleaseComObject(list); }
    }
    public static void Run() {
        Device device;
        ((Enumerator)new Devices()).GetDefaultAudioEndpoint(1, 0, out device);
        PeakMeter meter = Open<PeakMeter>(device);
        Manager manager = Open<Manager>(device);
        int grace = 32;
        while (true) {
            if (Capturing(manager)) grace = 3;
            else if (--grace == 0) return;
            for (int i = 0; i < 6; i++) {
                float peak;
                meter.GetPeakValue(out peak);
                Console.WriteLine((int)Math.Min(100, peak * 400));
                Thread.Sleep(40);
            }
        }
    }
}
'@
[VoiceMeter]::Run()
