export const GrainOverlay = () => {
	return (
		<div
			className="pointer-events-none fixed inset-0 z-100 h-full w-full overflow-hidden"
			aria-hidden="true"
		>
			<div
				className="absolute inset-0 opacity-[0.018] mix-blend-multiply"
				style={{
					backgroundImage: "url('/grain.png')",
					backgroundRepeat: "repeat",
					backgroundSize: "200px 200px",
				}}
			/>
			<div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_58%,rgba(15,15,16,0.05)_140%)]" />
		</div>
	);
};
