import { useSiteTheme } from "../../hooks/useSiteTheme";
import { SimulatorControls } from "./simulator/SimulatorControls";
import { SimulatorGajosPanel } from "./simulator/SimulatorGajosPanel";
import { SimulatorHeader } from "./simulator/SimulatorHeader";
import { SimulatorSensorPanel } from "./simulator/SimulatorSensorPanel";
import { useMandarinSimulator } from "./simulator/useMandarinSimulator";

interface MandarinSimulatorProps {
  motionPaused: boolean;
}

/**
 * Orquestador del Simulador Interactivo Mandarín (/simulador).
 */
export function MandarinSimulator({ motionPaused }: MandarinSimulatorProps) {
  const theme = useSiteTheme();
  const sim = useMandarinSimulator();

  return (
    <div
      id="mandarin-live-lab"
      className="bio-panel-mandarin mt-4 rounded-3xl p-5 sm:p-6"
    >
      <SimulatorHeader
        avatarState={sim.avatarState}
        theme={theme}
        motionPaused={motionPaused}
        analyzing={sim.analyzing}
        overallSeverity={sim.diagnosis.overallSeverity}
        overallStatus={sim.diagnosis.overallStatus}
        mode={sim.mode}
        campaignCode={sim.activeCampaign.code}
        campaignWindowLabel={sim.activeCampaign.windowLabel}
        biomeLabel={sim.effectiveReading.biomeLabel}
        copiedLink={sim.copiedLink}
        onShareScenario={() => void sim.handleShareScenario()}
        onReset={sim.handleReset}
      />

      <SimulatorControls
        mode={sim.mode}
        selectedCampaignId={sim.selectedCampaignId}
        campaignCode={sim.activeCampaign.code}
        presetIndex={sim.presetIndex}
        customAltitude={sim.customAltitude}
        showAltitudeInput={sim.showAltitudeInput}
        hasManualAlteration={sim.hasManualAlteration}
        isPlaying={sim.isPlaying}
        stepBlocks={sim.stepBlocks}
        safeBlockIndex={sim.safeBlockIndex}
        activeSeries={sim.activeSeries}
        hiddenVars={sim.hiddenVars}
        onSwitchToManual={sim.switchToManual}
        onSelectCampaign={sim.selectCampaign}
        onClearManualAlteration={sim.clearManualAlteration}
        onSelectPreset={sim.handleSelectPreset}
        onShowAltitudeInput={sim.setShowAltitudeInput}
        onChangeAltitude={sim.changeAltitude}
        onTogglePlay={sim.togglePlay}
        onChangeStepBlocks={sim.setStepBlocks}
        onChangeBlockIndex={sim.changeBlockIndex}
        onToggleChartVar={sim.toggleChartVar}
      />

      <div className="mt-4 grid items-stretch gap-5 lg:grid-cols-12">
        <SimulatorSensorPanel
          mode={sim.mode}
          campaignCode={sim.activeCampaign.code}
          hasManualOverride={Boolean(sim.manualOverride)}
          effectiveReading={sim.effectiveReading}
          irrigation={sim.diagnosis.irrigation}
          onUpdateField={sim.updateField}
        />

        <SimulatorGajosPanel
          diagnosis={sim.diagnosis}
          biomeType={sim.effectiveReading.biomeType}
          packetOpen={sim.packetOpen}
          copiedJson={sim.copiedJson}
          onTogglePacket={() => sim.setPacketOpen((prev) => !prev)}
          onCopyJson={() => void sim.handleCopyJson()}
        />
      </div>
    </div>
  );
}
