import { motion } from "motion/react";
import { User, Briefcase, Mail, MapPin, Github } from "lucide-react";

export function AboutSection() {
  return (
    <section className="w-full bg-white pt-32 pb-20">
      <div className="max-w-6xl mx-auto px-6 flex flex-col lg:flex-row items-center justify-between gap-12">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex-1"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-sm text-gray-500 mb-4"
          >
            01. About
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-5xl font-bold text-gray-900 mb-6"
          >
            안녕하세요,
            <br />
            <span className="text-gray-600 mt-2">저는 유정현입니다.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-gray-600 mb-8 leading-relaxed"
          >
            안전관리 솔루션의 백엔드와 스마트 글라스 기반 솔루션의 프론트엔드를 맡고 있는 풀스택 개발자입니다.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="space-y-3 text-gray-600"
          >
            {[
              { icon: User, text: "풀스택 개발자" },
              { icon: Briefcase, text: "주식회사 와트 재직 중" },
              { icon: MapPin, text: "경기도 성남시" },
              { icon: Mail, text: "dbdb1114@naver.com", href: "mailto:dbdb1114@naver.com" },
              { icon: Github, text: "github.com/dbdb1114", href: "https://github.com/dbdb1114" }
            ].map((item, index) => (
              <motion.div
                key={item.text}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                className="flex items-center gap-3"
              >
                <item.icon className="w-5 h-5 text-gray-400" />
                {item.href ? (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-gray-900 underline-offset-4 hover:underline transition-colors"
                  >
                    {item.text}
                  </a>
                ) : (
                  <span>{item.text}</span>
                )}
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50, scale: 0.9 }}
          whileInView={{ opacity: 1, x: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
          className="w-64 h-64 rounded-2xl shadow-lg overflow-hidden"
        >
          <img
            src="https://korea-history-test.s3.ap-northeast-2.amazonaws.com/portpolio/my_image.png"
            alt="유정현 프로필 사진"
            className="w-full h-full object-cover"
          />
        </motion.div>
      </div>
    </section>
  );
}