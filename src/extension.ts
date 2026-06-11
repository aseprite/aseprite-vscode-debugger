import * as vscode from "vscode";
import { WorkspaceFolder, DebugConfiguration, ProviderResult, CancellationToken } from "vscode";

export function activate(context: vscode.ExtensionContext) {
    const provider = new AsepriteLuaDebugConfigurationProvider();
    const factory = new AsepriteLuaDebugAdapterDescriptor();
    context.subscriptions.push(
        vscode.debug.registerDebugConfigurationProvider("aseprite-lua", provider),
        vscode.debug.registerDebugAdapterDescriptorFactory("aseprite-lua", factory)
    );
}

export function deactivate() {}

class AsepriteLuaDebugAdapterDescriptor implements vscode.DebugAdapterDescriptorFactory {
    async createDebugAdapterDescriptor(session: vscode.DebugSession, executable: vscode.DebugAdapterExecutable | undefined): Promise<vscode.DebugAdapterDescriptor> {
        return new vscode.DebugAdapterServer(session.configuration.port, session.configuration.address);
    }
}

class AsepriteLuaDebugConfigurationProvider implements vscode.DebugConfigurationProvider {
    resolveDebugConfiguration(folder: WorkspaceFolder | undefined, config: DebugConfiguration, token?: CancellationToken): ProviderResult<DebugConfiguration> {
        return config;
    }

    resolveDebugConfigurationWithSubstitutedVariables(folder: WorkspaceFolder | undefined, config: DebugConfiguration, token?: CancellationToken): ProviderResult<DebugConfiguration> {
        return config;
    }
}
