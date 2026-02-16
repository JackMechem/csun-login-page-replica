import Image from "next/image";

export default function Home() {
	return (
		<div className="flex justify-center">
			<Image
				width={10}
				height={500}
				alt="background"
				src={"https://shibboleth.csun.edu/idp/images/body_bg_jet.jpg"}
				className="w-full h-[500px] absolute top-0 z-[-1]"
			/>
			<div className="bg-white w-[960px] h-[500px] mt-0">
				<div className="h-auto w-full flex justify-between">
					<Image
						width={900}
						height={60}
						alt="csun logo"
						src={"https://shibboleth.csun.edu/idp/images/csun_208_56.png"}
						className="h-[56px] w-auto ml-[10px] mt-[14px]"
					/>
					<div className="mr-[15px] mt-[10px] flex flex-col gap-[5px]">
						<div className="text-gray-700 text-[11px]">
							Skip Nav | Accessibility | Calendar | Directory | A to Z | Webmail
						</div>
						<div className="self-end">
							<input className="mr-[5px]" />
							<button className="py-0 font-[400]">Submit</button>
						</div>
					</div>
				</div>
				<div className="bg-[#d00a2d] mt-[20px] h-[40px] px-[35px] text-white flex items-center justify-evenly font-semibold text-[16px]">
					<p>IT Help Center</p>
					<div className="bg-slate-400 w-[1px] h-[60%]" />
					<p>IT Services</p>
					<div className="bg-slate-400 w-[1px] h-[60%]" />
					<p>Training</p>
					<div className="bg-slate-400 w-[1px] h-[60%]" />
					<p>IT Policies</p>
					<div className="bg-slate-400 w-[1px] h-[60%]" />
					<p>Information Security</p>
					<div className="bg-slate-400 w-[1px] h-[60%]" />
					<p>About IT</p>
				</div>
				<div className="flex px-[10px] pt-[20px] gap-[20px]">
					<div className="w-auto grow flex-1">
						<h2 className="font-semibold text-gray-800 leading-none mt-0 mb-[6px] text-[22px]">
							Navigation
						</h2>
						<div className="w-full h-[6px] bg-slate-800 mb-[15px] " />
						<a className="text-[15px] text-[#781f1f] underline">
							Forgot My Password
						</a>
						<br />
						<a className="text-[15px] text-[#781f1f] underline">
							Forgot My User ID
						</a>
					</div>
					<div className="w-[49%] flex flex-col">
						<h2 className="font-semibold text-gray-800 leading-none mt-0 mb-[6px] text-[22px]">
							Login
						</h2>
						<div className="w-full h-[6px] bg-slate-800 mb-[15px]" />
						<p className="text-[13px] leading-[160%] tracking-[0.2px] mt-0 mb-0">
							Enter your user ID and password. New applicants should enter the
							email address and temporary password that you received from the
							University.
						</p>
						<p className="text-[13px] leading-[160%] tracking-[0.2px] italic mt-[25px] mb-0">
							For increased security, your connection will expire after 27
							minutes of inactivity.
						</p>
						<div className="flex flex-col px-[95px] gap-[20px] mt-[40px]">
							<div className="m-0 flex gap-[10px] w-full justify-between items-center">
								<p className="m-0 text-[13px] pl-[13px]">User ID:</p>
								<input className="w-[190px]" />
							</div>
							<div className="m-0 flex gap-[10px] w-full justify-between items-center">
								<p className="m-0 text-[13px]">Password:</p>
								<input className="w-[190px]" />
							</div>
						</div>
						<div className="bg-[#990000] self-center mt-[40px] border border-black px-[1px] w-fit shrink text-gray-100 text-[13px] font-semibold px-[1px] py-[5px]">
							Login
						</div>
					</div>
					<div className="w-auto grow flex-1">
						<h2 className="font-semibold text-gray-800 leading-none mt-0 mb-[6px] text-[22px]">
							Need Help?
						</h2>
						<div className="w-full h-[6px] bg-slate-800 mb-[15px]" />
						<p className="text-[15px] m-0">CSUN Users</p>
						<a className="text-[15px] text-[#781f1f] underline">
							IT Help Center
						</a>
						<p className="mt-[25px] text-[15px] m-0">
							Chancellor&apos;s Office Users
						</p>
						<a className="text-[15px] text-[#781f1f] underline mb-[25px]">
							CSU IT Support
						</a>
					</div>
				</div>
				<div className="w-full flex flex-col items-center mt-[30px]">
					<div className="flex gap-[20px] text-[13px]">
						<p className="text-gray-500 underline">
							<a>California State University</a>
						</p>
						<p className="text-gray-500 underline">
							<a>Terms and Conditions for Use</a>
						</p>
						<p className="text-gray-500 underline">
							<a>Emergency Information</a>
						</p>
					</div>
					<p className="p-0 m-0 text-[12px]">
						California State University, Northridge, 18111 Nordhoff Street,
						Northridge, CA 91330 / Phone: 818-677-1200
					</p>
					<p className="p-0 m-0 text-[12px] text-gray-500 mt-[10px]">
						© 2010 CSU Northridge
					</p>
				</div>
			</div>
		</div>
	);
}
