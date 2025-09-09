import Globe from 'react-globe.gl';
import Button from '../components/Button';
import { useState } from 'react';
const About = () => {
	const [isCopied, setIsCopied] = useState(false);
	const handleCopy = () => {
		navigator.clipboard.writeText('jhdlc12@gmail.com');

		setIsCopied(true);
		setTimeout(() => {
			setIsCopied(false);
		}, 2000);
	};
	return (
		<section className="c-space my-20" id="about">
			<div className="grid xl:grid-cols-3 xl:grid-rows-6 md:grid-cols-2 grid-cols-1 gap-5 h-full">
				<div className="col-span-1 xl: row-span-3">
					<div className="grid-container">
						<img
							src="/assets/grid1.png"
							alt="grid-1"
							className="w-full sm:h-[275px] h-fit object-contain"
						/>
						<div>
							<p className="grid-headtext">Hi, I'm Harold</p>
							<p className="grid-subtext">
								With 3 years of experience in web development, I specialize in
								creating dynamic and responsive websites using React, Three.js,
								and other modern technologies. My passion lies in crafting
								engaging user experiences and building innovative solutions that
								meet client needs.
							</p>
						</div>
					</div>
				</div>

				<div className="col-span-1 xl: row-span-3">
					<div className="grid-container">
						<img
							src="/assets/grid2.png"
							alt="grid-2"
							className="w-full sm:w-[276px] h-fit object-contain"
						/>
						<div>
							<p className="grid-headtext">Tech Stack</p>
							<p className="grid-subtext">
								I specialize in creating dynamic and responsive websites using
								React, Three.js, and other modern technologies
							</p>
						</div>
					</div>
				</div>
				<div className="col-span-1 xl: row-span-4">
					<div className="grid-container">
						<div className="rounded-3xl w-full sm:h-[326px] h-fit flex justify-center items-center">
							{/* <Globe
								height={326}
								width={326}
								backgroundColor="rgba(0,0,0,0)"
								backgroundImageOpacity={0.5}
								showAtmosphere
								showGraticules
								globeImageUrl="//unpkg.com/three-globe/example/img/earth-night.jpg"
								bumpImageUrl="//unpkg.com/three-globe/example/img/earth-topology.png"
							/> */}
						</div>
						<div>
							<p className="grid-headtext">I work remotely accross the globe</p>
							<p className="grid-subtext">
								I'm based in Philippies, with remote work available
							</p>
							<Button name="Contact Me" isBeam containerClass="w-full mt-10" />
						</div>
					</div>
				</div>
				<div className="xl:col-span-2 xl:row-span-3">
					<div className="grid-container">
						<img
							src="/assets/grid3.png"
							alt="grid-3 "
							className="w-full sm:h-[266px] h-fit object-contain"
						/>
						<div>
							<p className="grid-headtext">My Passion</p>
							<p className="grid-subtext">
								I like solving problems and building things that make a
								difference. I enjoy the process of creating and learning new
								technologies to solve complex problems.
							</p>
						</div>
					</div>
				</div>
				<div className="xl:col-span-1 xl:row-span-3">
					<div className="grid-container">
						<img
							src="/assets/grid4.png"
							alt="grid-4"
							className="w-full md:h-[126px] sm:h-[276px] h-fit object-cover sm:object-top"
						/>
						<div>
							<p className="grid-subtext text-center">Contact Me</p>
							<div className="copy-container">
								<img
									src={isCopied ? 'assets/tick.svg' : 'assets/copy.svg'}
									onClick={handleCopy}
									alt="copy"
								/>
								<p className="lg:text-2xl md:text-xl text-gray_gradient text-white">
									jhdlc12@gmail.com
								</p>
							</div>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
};

export default About;
