import { HubConnection, HubConnectionBuilder, LogLevel } from '@microsoft/signalr';

class SignalRService {
  private connection: HubConnection | null = null;

  public async StartConnection(url: string): Promise<void> {
    this.connection = new HubConnectionBuilder()
      .withUrl(url)
      .configureLogging(LogLevel.Information)
      .withAutomaticReconnect()
      .build();

    try {
      await this.connection.start();
      console.log('SignalR Connected successfully!');
    } catch (err) {
      console.log('SignalR Connection failed: ', err);
      throw err;
    }
  }

  public async StopConnection(): Promise<void> {
    if (this.connection) {
      await this.connection.stop();
      console.log('SignalR Connection stopped');
    }
  }

  public on<T>(methodName: string, callback: (data: T) => void): void {
    if (this.connection) {
      this.connection.on(methodName, callback);
    }
  }

  public off<T>(methodName: string, callback: (data: T) => void): void {
    if (this.connection) {
      this.connection.off(methodName, callback);
    }
  }

  public async invoke<T>(methodName: string, ...args: any[]): Promise<T> {
    if (this.connection) {
      return await this.connection.invoke<T>(methodName, ...args);
    }
    throw new Error('SignalR connection is not established');
  }

  public isConnected(): boolean {
    return this.connection?.state === 'Connected';
  }
}

export const signalRService = new SignalRService();
