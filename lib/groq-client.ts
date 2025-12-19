import Groq from 'groq-sdk';
import { dashboardData } from './dashboard-data';

// Initialize Groq client
const groq = new Groq({
    apiKey: 'your_API_KEY',
    dangerouslyAllowBrowser: true // Required for client-side usage
});

export async function getChatResponse(message: string): Promise<string> {
    try {
        // Check for greetings
        const greetings = ['hi', 'hello', 'hey', 'good morning', 'good afternoon', 'good evening'];
        const isGreeting = greetings.some(greeting => message.toLowerCase().includes(greeting));

        if (isGreeting) {
            const context = `You are a friendly TechSlashes dashboard assistant. Respond with a warm greeting and briefly mention you can help with dashboard questions, system status, alerts, devices, or analytics. Keep it short and welcoming.`;

            const completion = await groq.chat.completions.create({
                model: 'llama-3.1-8b-instant',
                messages: [
                    { role: 'system', content: context },
                    { role: 'user', content: message }
                ],
                max_tokens: 100,
                temperature: 0.8
            });

            return completion.choices[0]?.message?.content || 'Hello! How can I help you today?';
        }

        // Build context with dashboard data
        const context = `You are an AI assistant for TechSlashes IoT Dashboard. Always format responses with clear bullet points and structured information for easy reading.

DASHBOARD DATA:
• System Status: ${dashboardData.systemStatus}
• Total Assets: ${dashboardData.kpis.totalAssets}
• Active Alerts: ${dashboardData.kpis.activeAlerts}
• Online Devices: ${dashboardData.kpis.onlineDevices}
• AI Insights Generated: ${dashboardData.kpis.aiInsights}

DEVICE BREAKDOWN:
• Total Connected: ${dashboardData.devices.total} devices
• Bluetooth LE: ${dashboardData.devices.categories.bluetooth} devices
• RFID Systems: ${dashboardData.devices.categories.rfid} devices
• GPS Trackers: ${dashboardData.devices.categories.gps} devices
• Industrial Sensors: ${dashboardData.devices.categories.industrial} devices

SECURITY STATUS:
• Overall Status: ${dashboardData.security.status}
• Video Surveillance: ${dashboardData.security.videoFeeds} active cameras
• Main Gate: ${dashboardData.security.systemStatus.mainGate}
• Server Room: ${dashboardData.security.systemStatus.serverRoom}
• Loading Dock: ${dashboardData.security.systemStatus.loadingDock}

AUTOMATION:
• Active Rules: ${dashboardData.automation.activeRules}
• Executed Today: ${dashboardData.automation.executedToday}
• Key Automations: Temperature alerts, Battery warnings, Security protocols

SYSTEM HEALTH:
• Overall Health: ${dashboardData.health.overallHealth}
• Maintenance Due: ${dashboardData.health.maintenanceDue} assets
• Active Sensors: ${dashboardData.health.sensorStatus}
• Critical Assets: VALVE-445 (45%), MOTOR-234 (62%)

ASSET TRACKING:
• Total Tracked: ${dashboardData.tracking.totalAssets} assets
• Currently Moving: ${dashboardData.tracking.movingAssets}
• Fleet Types: Delivery trucks, Cargo ships, Air freight

RECENT ACTIVITY:
${dashboardData.recentActivity.map(a => `• ${a.message} (${a.time})`).join('\n')}

Always respond with bullet points, clear headings, and organized information.`;

        const completion = await groq.chat.completions.create({
            model: 'llama-3.1-8b-instant',
            messages: [
                { role: 'system', content: context },
                { role: 'user', content: message }
            ],
            max_tokens: 500,
            temperature: 0.7
        });

        return completion.choices[0]?.message?.content || 'I apologize, but I could not generate a response.';
    } catch (error) {
        console.error('Groq API error:', error);
        throw error;
    }
}
