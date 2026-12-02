import SwiftUI

@main
struct PlatformLabApp: App {
    var body: some Scene {
        WindowGroup { NotesView() }
    }
}
struct NotesView: View {
    @AppStorage("engineeringNote") private var note = ""
    @State private var draft = ""
    @State private var saved = false
    var body: some View {
        NavigationStack {
            Form {
                Section("Engineering note") {
                    TextEditor(text: $draft).frame(minHeight: 160)
                        .accessibilityLabel("Engineering note")
                    Button("Save locally") { note = draft; saved = true }
                    if saved { Text("Saved on this device").foregroundStyle(.secondary) }
                }
            }
            .navigationTitle("HRP Platform Lab")
            .onAppear { draft = note }
            .onChange(of: draft) { _ in saved = false }
        }
    }
}
